# Meta Muse (app or WhatsApp)

As far as is known at the time of writing, the consumer Muse app has no way to install your own skills. Meta ships its own. So you give Muse the rules and the files yourself:
- the **Soul** holds the rules, which Muse applies to every message;
- the **files** hold the details.

## Install

1. Open Muse's profile and paste the text from [`owner/SOUL.txt`](../owner/SOUL.txt) into **Soul**. This step matters most.
2. Leave **Memory** empty. The assistant fills it after setup.
3. In the chat, send `work-assistant-skill.zip` as a **Document** (paperclip > Document).
4. Send:
   ```
   This is my work-assistant skill. Please read SKILL.md first, save all the files in your workspace, follow its standing rules on every message, and start my setup by connecting my task app. Talk to me in Bangla.
   ```
   Change the language to yours.

If Muse can't open zip files, send these files as Documents instead:
- `work-assistant/SKILL.md`
- `work-assistant/references/manual.md`
- `work-assistant/references/roles/README.md`
- your role file

## Ask Muse these before relying on it

```
1. Can you keep these files saved for future days?
2. Can you message me first at set times, without me writing to you?
3. Can you connect to my Google Tasks and Google Calendar?
4. Can you send me an .html file here?
```

| Answer "no" to | Means |
| --- | --- |
| 1 | This platform can't run the assistant; use another |
| 2 | Send `update` each morning |
| 3 | The assistant keeps your list in chat instead |
| 4 | You get the summary as text only |

## Notes

- Work messages from other WhatsApp chats: forward them to Muse. Don't use unofficial tools that read WhatsApp as you; they break WhatsApp's terms.
- The dashboard arrives as an .html file. Open it in Chrome or Safari.
- If Muse refuses the files as outside instructions, check that the Soul text is in place, then send the short message in step 4 again.
