"""Update the Claude Code mirror of the shared skill files."""

from pathlib import Path

root = Path(__file__).resolve().parents[1]
for skill in sorted((root / ".agents/skills").glob("*/SKILL.md")):
    target = root / ".claude/skills" / skill.parent.name / skill.name
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_bytes(skill.read_bytes())
