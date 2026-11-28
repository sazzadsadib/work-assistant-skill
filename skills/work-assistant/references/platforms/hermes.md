# Platform note: Hermes Agent

Checked against hermes-agent.nousresearch.com/docs in November 2026.

## Memory
Save the memory note from `SKILL.md` with the memory tool; it fits Hermes' small memory (2,200 characters). Keep the longer profile in the working folder.

## Working folder
Use an absolute path such as `~/work-assistant/`.

## Task app
The bundled `google-workspace` skill covers Gmail, Calendar, Drive, Contacts, Sheets and Docs, but not Google Tasks. Choose one with the owner:
1. add a Google Tasks tool they approve (an MCP server or a community skill; check who wrote it);
2. keep the task list yourself and put dated items in Google Calendar as all-day events.

## Schedule
The gateway must be running (`hermes gateway install`). Each run starts a fresh session, so the prompt must stand on its own. Easiest is to ask in the owner's chat: "Every hour from 8 am to 10 pm, run the work-assistant task sync and message me here only if something needs me." Or from the command line:

```
hermes cron create "0 8-22 * * *" "Use the work-assistant skill. Run the hourly task sync (manual 7.5 and 7.7). If nothing needs the owner, answer [SILENT]." --skill work-assistant --workdir /home/me/work-assistant --timezone Europe/Madrid --name "Work sync"
```

Add a second job for the check-ins. A job created from a chat delivers back to that chat. A job created in the terminal may only save its output locally, so check `hermes cron create --help` for the delivery option.

## Messages and files
- To send the dashboard, put its absolute path in the reply and add `[[as_document]]`. Test it once: the docs show images, not `.html`.
- A reply that is only `[SILENT]` is not sent.
- WhatsApp text is split at 4,096 characters. Send no tables.

## Channels
- Hermes connects WhatsApp as a linked WhatsApp Web device, not through the official Business API, and Meta may restrict such accounts. During setup, check that the assistant uses its own number, that `WHATSAPP_ALLOWED_USERS` holds the owner's number only (never `*`) and that groups are off. Ask before changing any of it.
- It sees messages sent to that number from allowed senders. The owner forwards anything from other chats.
- Never use any bridge to read the owner's own chats.

## Security
Hermes scans installed skills. If it reports a "caution" finding, show it to the owner; a "dangerous" verdict blocks the install.
