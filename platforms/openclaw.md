# OpenClaw

OpenClaw loads standard `SKILL.md` skills. The skill's slug comes from the `name` in `SKILL.md`: `work-assistant`.

## Install

From a copy of this repository:

```bash
git clone https://github.com/sadib400/work-assistant-skill.git
openclaw skills install ./work-assistant-skill/skill/work-assistant
```

Add `--global` to install it for every agent, or `--force` to replace an older version.

Or copy the folder by hand:
- `~/.openclaw/skills/work-assistant/`: for all agents;
- `<agent workspace>/skills/work-assistant/`: for one agent. Workspace skills take precedence.

The skill is picked up in the next session. Then tell your agent: `Set up my work assistant.`

## Scheduling

OpenClaw agents can run on a schedule. Ask the assistant during setup to schedule:
- the hourly task sync during your working hours;
- the three daily check-ins.

It records them in `state.json`.

## Notes

- Commands and flags differ between OpenClaw versions. Check `openclaw skills --help` for yours.
- Read `SKILL.md` before installing any skill, this one included, to see what it does and what access it asks for.

Sources: [OpenClaw skills CLI docs](https://docs.openclaw.ai/cli/skills), [community install guide](https://dev.to/zacvibecodez/openclaw-skills-the-complete-guide-to-installing-59ck).
