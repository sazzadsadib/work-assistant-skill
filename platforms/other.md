# Any other AI agent

Any agent can run the skill if it can:
1. hold standing instructions that apply to every message;
2. read the skill files;
3. keep a working folder between sessions.

## Install

1. Find the place for **standing instructions**: system prompt, persona, custom instructions, project instructions, profile or soul. Paste [`owner/SOUL.txt`](../owner/SOUL.txt) there.
2. Give the agent the **skill folder**:
   - if it reads `SKILL.md` skills, install `skill/work-assistant/` as a skill;
   - otherwise, upload the zip or the files to its project, knowledge or files area.
3. Send:
   ```
   This is my work-assistant skill. Please read SKILL.md first, save all the files in your workspace, follow its standing rules on every message, and start my setup by connecting my task app.
   ```

## Why the standing instructions matter

Text inside an uploaded file counts as outside content, so a careful agent will not take it as orders. The standing-instructions box is yours, so the agent treats what is in it as your instruction. That is why the rules go there, and the details in the files.
