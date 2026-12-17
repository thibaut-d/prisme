"""Minimal public API for a workspace member."""


def greet(name: str = "monde") -> str:
    """Greet a person, rejecting an empty display name."""
    if not name.strip():
        raise ValueError("A name is required")
    return f"Bonjour, {name.strip()} !"
