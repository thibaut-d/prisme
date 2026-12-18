import json
from pathlib import Path

from prisme_api.main import app


def test_committed_schema_is_current() -> None:
    path = Path(__file__).resolve().parents[1] / "contracts/openapi.json"
    assert json.loads(path.read_text(encoding="utf-8")) == app.openapi(), (
        "Run uv run python scripts/openapi.py and then npm --prefix apps/web run generate:api"
    )


def test_operation_names_used_by_generated_clients() -> None:
    paths = app.openapi()["paths"]
    assert paths["/api/health"]["get"]["operationId"] == "health"
    assert paths["/api/mean"]["post"]["operationId"] == "computeMean"
