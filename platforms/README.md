# Install guides

One skill, every platform. The skill folder (`skill/work-assistant/`) is the same everywhere; only the way you add it differs.

| Platform | How the skill is added | Runs on its own every hour? | Runs the scripts? | Guide |
| --- | --- | --- | --- | --- |
| Claude (claude.ai web, desktop) | Upload as a skill | Depends on plan and features | Yes, with code execution on | [claude-ai.md](claude-ai.md) |
| Claude Code | Folder in the skills directory | With a scheduler or loop | Yes | [claude-code.md](claude-code.md) |
| OpenClaw | `openclaw skills install` or skills folder | Yes, with its scheduler | Yes | [openclaw.md](openclaw.md) |
| Hermes Agent | Skills folder | Yes, with its scheduler | Yes | [hermes.md](hermes.md) |
| ChatGPT | Project files + project instructions | Depends on plan and features | Often | [chatgpt.md](chatgpt.md) |
| Meta Muse (app or WhatsApp) | Soul + files sent in chat | Check with the assistant | Check with the assistant | [muse.md](muse.md) |
| Gemini | Gem instructions + knowledge files | Depends on features | Sometimes | [gemini.md](gemini.md) |
| Anything else | Instructions box + files | Varies | Varies | [other.md](other.md) |

Platform features change often, so the "Runs" columns are a guide, not a promise. The skill checks for itself what the platform can do (manual Part 0) and adapts:
- **No scheduler:** the owner sends "update" each morning.
- **No code execution:** the dashboard is built by hand.
- **Cannot keep files:** the assistant says so and stops.

After installing anywhere, run the 10-minute test in [`owner/TEST-CHECKLIST.txt`](../owner/TEST-CHECKLIST.txt).
