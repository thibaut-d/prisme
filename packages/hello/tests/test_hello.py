import pytest
from prisme_hello import greet


def test_greet() -> None:
    assert greet() == "Bonjour, monde !"
    assert greet(" Ada ") == "Bonjour, Ada !"


def test_blank_name() -> None:
    with pytest.raises(ValueError, match="name"):
        greet("  ")
