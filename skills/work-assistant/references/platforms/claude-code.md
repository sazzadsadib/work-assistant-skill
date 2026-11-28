# Platform note: Claude Code

Checked against code.claude.com/docs in November 2026.

## Memory
Save the memory note from `SKILL.md` with Claude Code's memory.

## Working folder
A folder on the owner's computer, such as `~/work-assistant/`.

## Task app
Use a Google Tasks and Calendar MCP server the owner adds and approves. Otherwise keep the list in the working folder.

## Schedule
`/loop` runs only while the session stays open. Use the desktop app's scheduled tasks if available, or the system scheduler running `claude -p` in the working folder. Cloud-run agents cannot see local files, so don't use them for this.

## Messages and files
Write the dashboard to `out/dashboard.html` and tell the owner its path.

## Channels
Connect email, Slack and others as MCP servers. Ask the owner to deny their send and edit tools in the permission settings, so read-only is enforced by the app and not only by these rules.
