import pytest
from fastapi.testclient import TestClient
from prisme_api.main import app

client = TestClient(app)


def test_health() -> None:
    assert client.get("/api/health").json() == {"status": "ok"}


def test_compute_mean() -> None:
    response = client.post("/api/mean", json={"values": [1, 2, 4.5]})
    assert response.status_code == 200
    assert response.json() == {"count": 3, "mean": 2.5}


@pytest.mark.parametrize(
    "body",
    [
        '{"values":[]}',
        '{"values":[true]}',
        '{"values":["3"]}',
        '{"values":[1],"typo":1}',
        '{"values":[1e400]}',
        '{"values":',
    ],
)
def test_invalid_request(body: str) -> None:
    response = client.post("/api/mean", content=body, headers={"Content-Type": "application/json"})
    assert response.status_code == 422
    errors = response.json()["detail"]
    assert errors and all(set(error) == {"loc", "msg", "type"} for error in errors)


def test_validation_messages_never_echo_sample_values() -> None:
    marker = "synthetic_sample_7319"
    response = client.post("/api/mean", json={"values": [marker, marker]})
    assert response.status_code == 422
    assert marker not in response.text
