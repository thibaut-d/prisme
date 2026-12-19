"""Check guidance that must remain usable in a fresh checkout."""

import re
from collections.abc import Iterator
from pathlib import Path
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parents[1]


def test_short_shared_entry() -> None:
    assert (ROOT / "AGENTS.md").stat().st_size <= 8192, "Move procedures into skills"
    assert "@AGENTS.md" in (ROOT / "CLAUDE.md").read_text(encoding="utf-8").splitlines()


def test_skill_catalogs_match() -> None:
    source = ROOT / ".agents/skills"
    mirror = ROOT / ".claude/skills"
    names = {path.parent.name for path in source.glob("*/SKILL.md")}
    assert names and names == {path.parent.name for path in mirror.glob("*/SKILL.md")}
    for name in names:
        skill = source / name / "SKILL.md"
        text = skill.read_text(encoding="utf-8")
        header, body = text.removeprefix("---\n").split("\n---\n", 1)
        assert f"name: {name}" in header.splitlines() and body.strip()
        assert re.search(r"^description: \S", header, re.MULTILINE)
        assert skill.read_bytes() == (mirror / name / "SKILL.md").read_bytes(), (
            "Run uv run python scripts/sync_skills.py"
        )


def local_links(page: Path) -> Iterator[tuple[Path, str]]:
    for link in re.findall(r"\]\(([^ )]+)\)", page.read_text(encoding="utf-8")):
        url = urlsplit(link)
        if not url.scheme and url.path:
            yield (page.parent / unquote(url.path)).resolve(), unquote(url.fragment)


def test_local_markdown_links() -> None:
    pages = list(ROOT.glob("*.md"))
    for folder in ("docs", "todo", ".agents", ".claude/skills", ".github"):
        pages.extend((ROOT / folder).rglob("*.md"))
    for page in pages:
        for target, _ in local_links(page):
            assert target.is_relative_to(ROOT) and target.exists(), f"{page}: {target}"


def test_audit_guides_are_reachable() -> None:
    """Follow the links an agent can discover, including specialist control IDs."""
    folder = ROOT / "docs/audits"
    pending = [ROOT / "docs/AUDITS.md"]
    seen: set[Path] = set()
    while pending:
        page = pending.pop()
        if page in seen:
            continue
        seen.add(page)
        for target, anchor in local_links(page):
            if not target.is_relative_to(folder) or target.suffix != ".md":
                continue
            pending.append(target)
            if anchor:
                # Each specialist control uses an ASCII heading as a stable ID.
                lines = target.read_text(encoding="utf-8").splitlines()
                assert lines.count(f"## {anchor.upper()}") == 1, f"{page}: {target}#{anchor}"

    unreachable = set(folder.rglob("*.md")) - seen
    assert not unreachable, f"Link these guides from the audit catalog: {unreachable}"
