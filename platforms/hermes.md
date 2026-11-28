# Hermes Agent

Hermes Agent supports skills and MCP servers. If your version reads `SKILL.md` skills, install this one like any other skill.

## Install

1. Copy `skill/work-assistant/` into your Hermes skills directory. See your version's skills guide for the exact path.
2. Restart or start a new session so Hermes picks it up.
3. Tell Hermes: `Set up my work assistant.`

If your version does not load `SKILL.md` skills, follow [other.md](other.md): put [`owner/SOUL.txt`](../owner/SOUL.txt) in its system or persona prompt, and give it the skill folder as files.

## Scheduling

Hermes can run scheduled jobs. Ask the assistant during setup to schedule the hourly task sync and the daily check-ins.

## Notes

Hermes can connect Google services through MCP servers. Prefer read-only access for mail and chat. The skill never sends messages, whatever access it has.
