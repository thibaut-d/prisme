"""Check the real workspace graph, including imports hidden by a shared environment."""

import ast
import sys
import tomllib
from graphlib import TopologicalSorter
from importlib.metadata import packages_distributions
from pathlib import Path

import pytest
from packaging.requirements import Requirement
from packaging.utils import canonicalize_name

ROOT = Path(__file__).resolve().parents[1]


def members(root: Path) -> dict[str, Path]:
    lock = tomllib.loads((root / "uv.lock").read_text(encoding="utf-8"))
    paths = {
        pkg["name"]: root / pkg["source"]["editable"]
        for pkg in lock["package"]
        if "editable" in pkg["source"]
    }
    assert paths and set(paths) == set(lock["manifest"]["members"]), "Check workspace membership"
    return paths


def imports(path: Path) -> set[str]:
    tree = ast.parse(path.read_text(encoding="utf-8"), filename=str(path))
    names: set[str] = set()
    for node in ast.walk(tree):
        if isinstance(node, ast.Import):
            names.update(alias.name for alias in node.names)
        elif isinstance(node, ast.ImportFrom) and not node.level and node.module:
            names.add(node.module)
            # "from pkg import _impl as impl" also crosses a private boundary.
            for alias in node.names:
                if alias.name.startswith("_"):
                    names.add(f"{node.module}.{alias.name}")
    return names


def check_imports(
    path: Path, own: str, declared: set[str], local: dict[str, str], external: dict[str, list[str]]
) -> None:
    for name in imports(path):
        module = name.split(".")[0]
        if module == own or module in sys.stdlib_module_names:
            continue
        if module in local:
            assert name == module, f"{path}: use the public API of {module}"
            assert local[module] in declared, f"{path}: declare {local[module]}"
        else:
            providers = {canonicalize_name(p) for p in external.get(module, [])}
            assert providers & declared, f"{path}: declare a provider for {module}"


def test_workspace() -> None:
    paths = members(ROOT)
    config = tomllib.loads((ROOT / "pyproject.toml").read_text(encoding="utf-8"))
    mypy_roots = [ROOT / path for path in config["tool"]["mypy"]["files"]]
    local = {name.replace("-", "_"): name for name in paths}
    external = dict(packages_distributions())
    graph: dict[str, set[str]] = {}
    for name, folder in paths.items():
        assert any(folder.is_relative_to(root) for root in mypy_roots), f"Outside mypy roots {name}"
        project = tomllib.loads((folder / "pyproject.toml").read_text(encoding="utf-8"))
        declared: set[str] = {
            canonicalize_name(Requirement(d).name) for d in project["project"]["dependencies"]
        }
        graph[name] = declared.intersection(paths)
        for dependency in graph[name]:
            assert paths[dependency].is_relative_to(ROOT / "packages"), "Cannot depend on an app"
            assert project["tool"]["uv"]["sources"][dependency] == {"workspace": True}
        if folder.is_relative_to(ROOT / "packages"):
            assert not declared.intersection({"fastapi", "uvicorn"}), "Keep HTTP in the app"

        module = name.replace("-", "_")
        src = folder / "src" / module
        assert (src / "__init__.py").is_file() and (src / "py.typed").is_file(), folder
        assert any((folder / "tests").rglob("test_*.py")), f"Missing tests for {name}"
        sources = list((folder / "src").rglob("*.py"))
        assert sources, f"Empty audit scope for {name}"
        print(f"{name}: {len(sources)} sources, local dependencies: {sorted(graph[name])}")
        for path in sources:
            check_imports(path, module, declared, local, external)
    list(TopologicalSorter(graph).static_order())


@pytest.mark.parametrize(
    ("code", "reason"),
    [
        ("import other", "declare other"),
        ("from other._internal import f", "use the public API"),
        ("from pydantic import BaseModel", "declare a provider"),
    ],
)
def test_detects_forbidden_imports(tmp_path: Path, code: str, reason: str) -> None:
    source = tmp_path / "example.py"
    source.write_text(code, encoding="utf-8")
    with pytest.raises(AssertionError, match=reason):
        check_imports(source, "example", set(), {"other": "other"}, {"pydantic": ["pydantic"]})


def test_declared_dependency_still_requires_public_imports(tmp_path: Path) -> None:
    source = tmp_path / "example.py"
    source.write_text("from other import _impl as impl", encoding="utf-8")
    with pytest.raises(AssertionError, match="use the public API"):
        check_imports(source, "example", {"other"}, {"other": "other"}, {})
    source.write_text("from other import public as _local_alias", encoding="utf-8")
    check_imports(source, "example", {"other"}, {"other": "other"}, {})


def test_empty_inventory_cannot_pass(tmp_path: Path) -> None:
    (tmp_path / "uv.lock").write_text("package = []", encoding="utf-8")
    with pytest.raises(AssertionError, match="workspace membership"):
        members(tmp_path)
