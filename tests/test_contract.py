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


def test_error_schema_describes_only_the_fields_actually_returned() -> None:
    schema = app.openapi()
    models = schema["components"]["schemas"]
    response = schema["paths"]["/api/mean"]["post"]["responses"]["422"]
    ref = response["content"]["application/json"]["schema"]["$ref"]
    body = models[ref.split("/")[-1]]
    assert body.get("required") == ["detail"]
    item = models[body["properties"]["detail"]["items"]["$ref"].split("/")[-1]]
    assert set(item["properties"]) == set(item["required"]) == {"loc", "msg", "type"}
    assert item["additionalProperties"] is False
