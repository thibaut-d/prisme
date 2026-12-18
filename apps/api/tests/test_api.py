"""HTTP contract for 0.1.0 clients. Keep the examples independent of generated models."""

import json

import httpx2
import pytest


def test_health(client: httpx2.Client) -> None:
    response = client.get("/api/health")
    assert response.status_code == 200
    assert response.json() == {"status": "ok"}


@pytest.mark.parametrize(
    ("values", "expected"),
    [
        ([1, 2, 4.5], 2.5),
        ([-1e100], -1e100),
        ([1e100] * 1000, 1e100),
        ([1e20, 1, -1e20], 1 / 3),
        ([2e-24, 4e-24], 3e-24),
    ],
)
def test_compute_mean(client: httpx2.Client, values: list[float], expected: float) -> None:
    response = client.post("/api/mean", json={"values": values})
    assert response.status_code == 200
    result = response.json()
    assert set(result) == {"count", "mean"}
    assert type(result["count"]) is int and result["count"] == len(values)
    assert type(result["mean"]) in (int, float)
    assert result["mean"] == pytest.approx(expected, rel=1e-14, abs=0)


@pytest.mark.parametrize("value", [-1e100, 1e100])
def test_constant_batch_can_be_reused(client: httpx2.Client, value: float) -> None:
    # Rounding the sum before dividing by 463 used to push the mean outside the domain.
    first = client.post("/api/mean", json={"values": [value] * 463})
    assert first.status_code == 200
    result = first.json()["mean"]
    repeated = client.post("/api/mean", json={"values": [result]})
    assert repeated.status_code == 200
    assert result == value


@pytest.mark.parametrize(
    "body",
    [
        '{"values":[]}',
        '{"values":[true]}',
        '{"values":["3"]}',
        '{"values":[1],"typo":1}',
        '{"values":[-1e101]}',
        '{"values":[1e101]}',
        pytest.param(json.dumps({"values": [0] * 1001}), id="too-many-samples"),
        '{"values":[1e400]}',
        '{"values":',
    ],
)
def test_invalid_request(client: httpx2.Client, body: str) -> None:
    response = client.post("/api/mean", content=body, headers={"Content-Type": "application/json"})
    assert response.status_code == 422
    errors = response.json()["detail"]
    assert isinstance(errors, list) and errors
    for error in errors:
        assert set(error) == {"loc", "msg", "type"}
        assert isinstance(error["loc"], list) and error["loc"]
        assert isinstance(error["msg"], str) and error["msg"]
        assert isinstance(error["type"], str) and error["type"]


def test_validation_messages_never_echo_sample_values(client: httpx2.Client) -> None:
    marker = "synthetic_sample_7319"
    response = client.post("/api/mean", json={"values": [marker, marker]})
    assert response.status_code == 422
    assert marker not in response.text
