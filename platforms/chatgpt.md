# ChatGPT

ChatGPT has no skill upload, as far as is known at the time of writing. Use a Project, which keeps files and instructions for every chat inside it.

## Install

1. Create a **Project**, for example "Work assistant".
2. Upload `work-assistant-skill.zip` to the project's files.
3. Paste the text from [`owner/PROJECT-INSTRUCTIONS.txt`](../owner/PROJECT-INSTRUCTIONS.txt) into the project's **Instructions**. Add the standing rules from [`owner/SOUL.txt`](../owner/SOUL.txt) if there is room.
4. Start a chat in the project and send: `Set up my work assistant using SKILL.md.`

## Notes

- ChatGPT can unzip and run the scripts when its code tool is available. If it can't, upload `SKILL.md`, `references/manual.md`, `references/roles/README.md` and your role file directly.
- Files created in one chat may not carry over to the next. Ask the assistant during setup whether it can keep its working folder between chats, and follow its answer.
- For scheduled runs, use ChatGPT's scheduled tasks if your plan has them. Otherwise send `update` each morning.
- Connect Google services through ChatGPT's connectors when the assistant asks.
