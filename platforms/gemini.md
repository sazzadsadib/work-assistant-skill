# Google Gemini

Gemini has no `SKILL.md` install, as far as is known at the time of writing. A **Gem** gives you instructions and files that apply to every chat with it.

## Install

1. Create a new Gem, for example "Work assistant".
2. In its **instructions**, paste the text from [`owner/SOUL.txt`](../owner/SOUL.txt).
3. In its **knowledge**, add these files from the skill folder:
   - `SKILL.md`
   - `references/manual.md`
   - `references/roles/README.md`
   - your role file
4. Start a chat with the Gem and send: `Set up my work assistant.`

## Notes

- Gemini works with Google Tasks and Google Calendar in the same account. Allow access when it asks.
- A Gem cannot always keep its own working files between chats. Ask during setup. If it can't, the assistant keeps the state in your Google Tasks notes and asks you to re-share the dashboard data when needed. The full dashboard needs a platform that keeps files.
- Use scheduled actions if your plan has them; otherwise send `update` each morning.
