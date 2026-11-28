# Platform note: ChatGPT and Codex

Checked against help.openai.com and the Codex docs in November 2026.

## ChatGPT

### Memory
Save the memory note from `SKILL.md` to ChatGPT memory. If memory is off, tell the owner.

### Working folder
Files made in one chat are not promised to persist. Use light mode (manual Part 0) unless you can confirm a file survives into a new chat.

### Task app
No built-in Google Tasks app was found. Options: a third-party Google Tasks app the owner approves, or the Google Calendar app with dated tasks as all-day events.

### Schedule
Scheduled tasks: free accounts can run once a day at most, and paid plans up to once an hour. Active task limits are small (3 on Free and Go, 5 on Plus, 10 on Business and Edu, 15 on Pro and Enterprise), so create one hourly sync and one daily summary, no more. Scheduled tasks in a Project cannot read the Project's files, so each task prompt must include the memory note and say where the task list is.

### Channels
Use the Gmail, Calendar and Slack apps for reading only.

## Codex
Codex loads skills from `.agents/skills` (in a repository or in the home folder). Use the same memory note where Codex has memory. Use a Google Tasks MCP server the owner approves, and Codex automations for the schedule.
