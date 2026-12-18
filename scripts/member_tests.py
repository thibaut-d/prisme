"""Opt-in pytest plugin for the full check. Targeted runs need only their own tests."""

import tomllib

import pytest

executed: set[str] = set()


def pytest_runtest_logreport(report: pytest.TestReport) -> None:
    if report.when == "call" and not report.skipped:
        executed.add(report.nodeid)


def pytest_sessionfinish(session: pytest.Session, exitstatus: int) -> None:
    if exitstatus not in (pytest.ExitCode.OK, pytest.ExitCode.NO_TESTS_COLLECTED):
        return
    root = session.config.rootpath
    lock = tomllib.loads((root / "uv.lock").read_text(encoding="utf-8"))
    print("\nWorkspace tests")
    suites = {
        package["name"]: root / package["source"]["editable"] / "tests"
        for package in lock["package"]
        if "editable" in package["source"]
    }
    suites["tests/"] = root / "tests"
    for name, directory in suites.items():
        selected = {item.nodeid for item in session.items if item.path.is_relative_to(directory)}
        count = len(selected & executed)
        print(f"{name}: {len(selected)} selected, {count} executed")
        if not count:
            reason = "all skipped or xfailed" if selected else "no tests selected"
            print(f"ERROR: {directory.relative_to(root)} ({reason})")
            session.exitstatus = pytest.ExitCode.TESTS_FAILED
