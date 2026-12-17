"""Install each member with only its locked runtime dependencies and import it."""

import os
import subprocess
import tomllib
from pathlib import Path
from tempfile import TemporaryDirectory

ROOT = Path(__file__).resolve().parents[1]
lock = tomllib.loads((ROOT / "uv.lock").read_text(encoding="utf-8"))
environment = os.environ.copy()
environment.pop("VIRTUAL_ENV", None)
for member in lock["manifest"]["members"]:
    with TemporaryDirectory() as env:
        subprocess.run(
            ["uv", "sync", "--locked", "--no-editable", "--no-dev", "--package", member],
            cwd=ROOT,
            env={**environment, "UV_PROJECT_ENVIRONMENT": env},
            check=True,
        )
        python = Path(env) / ("Scripts/python.exe" if os.name == "nt" else "bin/python")
        subprocess.run(
            [
                str(python),
                "-I",
                "-c",
                "import importlib, sys; importlib.import_module(sys.argv[1])",
                member.replace("-", "_"),
            ],
            check=True,
        )
        print(f"{member} OK", flush=True)
