"""Run the same checks locally and in CI. Never rewrite a tracked contract."""

import shutil
import subprocess
import sys
from pathlib import Path
from tempfile import TemporaryDirectory

ROOT = Path(__file__).resolve().parents[1]
WEB = ROOT / "apps/web"


def run(*command: str, cwd: Path = ROOT) -> None:
    print("+", *command, flush=True)
    subprocess.run(command, cwd=cwd, check=True)


def main() -> None:
    npm = shutil.which("npm")
    if npm is None:
        raise SystemExit("Install Node.js and npm first.")
    run("uv", "lock", "--check")
    run("ruff", "check", ".")
    run("ruff", "format", "--check", ".")
    run("mypy")
    run(sys.executable, "-m", "pytest", "-p", "scripts.member_tests")
    run(sys.executable, "scripts/isolated.py")
    with TemporaryDirectory() as temp:
        output = Path(temp) / "schema.d.ts"
        run(
            npm,
            "exec",
            "--offline",
            "--",
            "openapi-typescript",
            "../../contracts/openapi.json",
            "-o",
            str(output),
            cwd=WEB,
        )
        if output.read_bytes() != (WEB / "src/api/schema.d.ts").read_bytes():
            raise SystemExit("Types changed. Run npm --prefix apps/web run generate:api")
    for task in ("lint", "test", "build"):
        run(npm, "run", task, cwd=WEB)


if __name__ == "__main__":
    main()
