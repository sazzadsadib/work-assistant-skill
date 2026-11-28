# Claude (claude.ai on the web or desktop)

Claude reads `SKILL.md` skills natively.

## Install

1. Download `work-assistant-skill.zip` from the repository's Releases page, or build it with `node scripts/package.mjs`. The zip holds one folder, `work-assistant/`, with `SKILL.md` inside. That is the layout Claude expects.
2. In Claude, open the skills settings and upload the zip. Anthropic's help centre describes this as **Customize > Skills > + > Upload a skill**; older guides say **Settings > Capabilities > Skills**. Use whichever your app shows.
3. Turn on **code execution and file creation** if your plan has it. The assistant uses it to check and build the dashboard. Without it, the skill falls back to building the dashboard by hand.
4. Optional but recommended: paste [`owner/SOUL.txt`](../owner/SOUL.txt) into your personal or project instructions, so the standing rules apply to every message.
5. Start a chat and send: `Set up my work assistant.`

## Notes

- Uploaded skills are private to you until you share them.
- Claude only runs when you talk to it, unless your plan offers scheduled or background tasks. Without them, send `update` each morning and the assistant does the rest.
- Connect Google Tasks, Google Calendar and Gmail through Claude's connectors when the assistant asks.

Source: [Claude help centre, creating custom skills](https://support.claude.com/en/articles/12512198-creating-custom-skills).
