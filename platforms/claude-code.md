# Claude Code

## Install

Copy or link the skill folder into a skills directory. Personal skills, available in every project:

```bash
git clone https://github.com/sadib400/work-assistant-skill.git
cp -r work-assistant-skill/skill/work-assistant ~/.claude/skills/work-assistant
```

Or for one project only:

```bash
mkdir -p .claude/skills && cp -r work-assistant-skill/skill/work-assistant .claude/skills/
```

Start Claude Code and say: `Set up my work assistant.`

## Running on a schedule

Claude Code runs when you start it. For the hourly task sync and the check-ins, use a scheduler that starts a Claude Code session with a short prompt such as `Run my work assistant hourly sync`. Examples: Claude Code's own scheduling features if your version has them, cron on macOS or Linux, Task Scheduler on Windows.

## Notes

- The working folder (copied from `assets/workspace/` on first run) should live outside the skill folder, for example `~/work-assistant/workspace/`. The assistant records its path in `state.json`.
- `node check.mjs` and `node build.mjs` run directly.
