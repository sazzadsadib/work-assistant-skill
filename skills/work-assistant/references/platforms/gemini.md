# Platform note: Gemini app and Gemini CLI

Checked against support.google.com/gemini and the Gemini CLI docs in November 2026.

## Gemini app

### Memory
Save the memory note from `SKILL.md` to Gemini's saved information.

### Working folder
Chats don't keep a working folder. Use light mode (manual Part 0).

### Task app
Google Tasks and Calendar come through the Google Workspace connected app. Check with a real read before relying on it. Connected apps need Keep Activity turned on.

### Schedule
Scheduled actions run daily, weekly or monthly, with at most 10 active, and no hourly option was found. Create a morning, a midday and an evening action. Do the task sync whenever the owner messages. Gemini may switch an unused schedule off, so mention it if one stops.

### Files and code
Skills accept text files; `.mjs` scripts are left out of the Gemini package, and scripts cannot reach outside services. Build the dashboard by hand (manual 12.2) only if you can produce the file; otherwise send the summary as text.

## Gemini CLI
Use the same memory note where the CLI has memory. Skills load from `~/.gemini/skills/` or `.agents/skills/`. Use a Google Tasks MCP server or tool the owner approves, and the system scheduler for timed runs.
