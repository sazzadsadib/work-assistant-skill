# Install Work Assistant

**People:** send your agent this one message.

```
Install this skill: https://github.com/sazzadsadib/work-assistant-skill
```

The rest of this page is for the agent that receives it.

---

## For the agent

The person asked you to install this skill. Carry out the steps yourself; they don't need to edit any file or paste any text. Your own safety rules and your app's approval prompts come first. If a step needs their approval, ask once, in plain words.

Installing does four things. Say so in your first reply, before you change anything:

1. adds the skill;
2. saves one short note in your app's memory;
3. creates a private working folder for their data;
4. starts setup, which asks before connecting any account.

### Step 1. Add the skill

| Your app | How |
| --- | --- |
| OpenClaw | `openclaw skills install git:sazzadsadib/work-assistant-skill@openclaw` |
| Hermes Agent | `hermes skills install sazzadsadib/work-assistant-skill/skills/work-assistant` |
| Claude Code | `git clone --depth 1 https://github.com/sazzadsadib/work-assistant-skill` into a temporary folder, then copy `skills/work-assistant` to `~/.claude/skills/work-assistant` |
| Codex | The same clone, then copy `skills/work-assistant` to `~/.agents/skills/work-assistant` |
| Gemini CLI | `gemini skills install https://github.com/sazzadsadib/work-assistant-skill.git --path skills/work-assistant` |
| Cursor and others that load `SKILL.md` | `npx skills add sazzadsadib/work-assistant-skill -g`, or copy `skills/work-assistant` into your skills folder |
| Meta Muse, and chat apps that can read the web and keep files | Download the two files below into your workspace |
| Anything else | Copy `skills/work-assistant` somewhere you keep files |

The two files for apps without a skill installer:

- `https://github.com/sazzadsadib/work-assistant-skill/releases/latest/download/work-assistant-guide.md`
- `https://github.com/sazzadsadib/work-assistant-skill/releases/latest/download/dashboard-template.html`

If your app only lets the person add skills through its own upload screen, you can't do that step for them. Give them this link and the clicks from the table at the end of this page, then continue once the skill is there: `https://github.com/sazzadsadib/work-assistant-skill/releases/latest/download/work-assistant-skill.zip`

### Step 2. Read it

Read `SKILL.md` (in the one-file guide, the section with that name), then your platform note in `references/platforms/`.

### Step 3. Save the memory note

Save the note under **Memory note** in `SKILL.md` with your app's own memory feature (Hermes: the memory tool; Meta Muse: memory, and Soul only if they say yes). Don't edit your configuration or instruction files as part of this install. If your app has no memory, say so and carry on.

### Step 4. Start setup

Continue straight away with setup in the manual, Part 3: create the working folder, connect the task app, then learn their work. Use their language and time zone.

End your first setup message with one short report: what you installed, the note you saved, and that "remove my work assistant" undoes it.

### Updating

When they say "update my work assistant", repeat step 1, replace the memory note if it changed, and keep the working folder (manual 14.3).

### Removing

Ask first. Then stop the scheduled runs, delete the memory note and the skill, and list the account access they may want to revoke. Delete the working folder only if they say so.

---

## Apps that need an upload

These apps don't let an agent install a skill from a link, so one upload is needed.

| App | Clicks |
| --- | --- |
| Claude app | Customize > Skills > + > Create skill > Upload a skill, with `work-assistant-skill.zip`. Code execution must be on. |
| ChatGPT (Business, Enterprise, Healthcare, Edu) | Plugins > Skills > Add > Upload from your computer, with `work-assistant-skill.zip` |
| Gemini app | Customize > Skills > Create > Upload, with `work-assistant-gemini.zip` |

Then say: `Set up my work assistant.`

On personal ChatGPT plans, which have no skill upload, paste the repository link and say "Read the work assistant guide from this repository and set me up." How much of it persists depends on the app.
