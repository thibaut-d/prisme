import argparse
import re
from collections.abc import Iterator

import httpx2
import pytest


def local_url(value: str) -> str:
    match = re.fullmatch(r"http://127\.0\.0\.1:([1-9][0-9]{0,4})/?", value)
    if not match or int(match[1]) > 65535:
        raise argparse.ArgumentTypeError("Use http://127.0.0.1:<port> with a local test server")
    return value


def pytest_addoption(parser: pytest.Parser) -> None:
    parser.addoption("--prisme-url", type=local_url, help="Replay API checks on a local server")


@pytest.fixture(scope="module")
def client(pytestconfig: pytest.Config) -> Iterator[httpx2.Client]:
    url = pytestconfig.getoption("--prisme-url")
    if url is not None:
        with httpx2.Client(base_url=url, trust_env=False, follow_redirects=False) as remote:
            yield remote
        return

    from fastapi.testclient import TestClient
    from prisme_api.main import app

    with TestClient(app, follow_redirects=False) as embedded:
        yield embedded
