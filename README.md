# Work Assistant skill

An [Agent Skill](https://agentskills.io) that turns your AI agent into your work assistant. It suits anyone with things to get done by a date: a merchandiser, a student, a job seeker, a nurse, a manager, a developer.

## Install

Send your agent this message:

```
Install this skill: https://github.com/sazzadsadib/work-assistant-skill
```

The agent reads [INSTALL.md](INSTALL.md), adds the skill, saves a short note in its memory, creates a private folder for your data and starts setup. It asks before connecting any of your accounts.

This works where the agent can install skills or keep files: OpenClaw, Hermes Agent, Claude Code, Codex, Gemini CLI and similar, and it is designed to work in Meta Muse. The Claude, ChatGPT and Gemini apps don't let an agent add a skill from a link, so there you [upload one file](INSTALL.md#apps-that-need-an-upload). Installation has not yet been tested end to end inside any of these apps.

## What it does

The assistant keeps your tasks in a task app (Google Tasks if your agent can connect it), checks the list through the day, and asks you when a task has no deadline or a deadline has passed. If you connect email, Slack or another channel, it reads it to find what people asked you for. It never sends or replies for you. Each morning it sends a summary with a dashboard: one HTML file you can open on your phone.

After every change it shows a line like this, so you can check it did what it said:

```
✅ Added: Send PP photo to Sam | due Thu 28 Nov | Work
```

It speaks your language and uses your time zone, working week, date style and currency.

## What each app can do

| App | Hourly checks | Keeps files | Google Tasks |
| --- | --- | --- | --- |
| OpenClaw | Yes | Yes | With the `gog` tool |
| Hermes Agent | Yes | Yes | Needs a tool you add |
| Claude Code, Codex, Gemini CLI | With a scheduler you set up | Yes | Needs an MCP server |
| Claude app | Cowork, paid plans | In a Cowork folder | Needs a custom connector |
| ChatGPT | Paid plans | Not promised | Third-party app, or Calendar |
| Gemini app | No, daily at most | No | Google Workspace connection |
| Meta Muse | Custom intervals, within the usage limit | Yes | Check its connectors |

This comes from each product's documentation as read in November 2026 ([sources](docs/platforms.md)). Where an app can't keep files, the skill switches to a smaller "light mode": the task list becomes the only record.

## Roles

Everyone gets the same core: tasks with dates and times, reminders, follow-ups with ready drafts, questions about missing or passed deadlines, and the dashboard. Role files add the rest.

| Role file | For | Adds |
| --- | --- | --- |
| [study-coach](skills/work-assistant/references/roles/study-coach.md) | Students and exam candidates | Revision plans, quizzes, explanations, spaced review |
| [teacher](skills/work-assistant/references/roles/teacher.md) | Teachers, tutors, trainers | Lesson plans, question papers with answer keys, marking help |
| [job-search](skills/work-assistant/references/roles/job-search.md) | Job seekers | Job leads with fit scores, tailored CVs, mock interviews |
| [operations](skills/work-assistant/references/roles/operations.md) | Merchandising, production, workshops, logistics, projects | Step chains, slip warnings, supplier and client chasers |
| [sales](skills/work-assistant/references/roles/sales.md) | Sales, account managers, agents | Pipeline, target pace, follow-ups, meeting prep |
| [leader](skills/work-assistant/references/roles/leader.md) | Founders, executives, managers | Delegation tracking, meeting briefs, KPI pace |
| [developer](skills/work-assistant/references/roles/developer.md) | Software and IT | Tickets, reviews, on-call, standup notes |
| [early-career](skills/work-assistant/references/roles/early-career.md) | Interns, trainees | Learning plan, daily log, report outline |
| [health-self](skills/work-assistant/references/roles/health-self.md) | Patients and caregivers | Medicine and appointment reminders, readings log |
| [clinician](skills/work-assistant/references/roles/clinician.md) | Doctors, nurses | Duty, admin and exam study, with no patient data |
| [life-admin](skills/work-assistant/references/roles/life-admin.md) | Anyone | Renewals, bills, family dates |

Sample dashboards for merchandising, sales, a vehicle workshop, interiors, a student and a job seeker are in [`site/examples`](skills/work-assistant/assets/workspace/site/examples). The people and companies in them are made up. Dates and numbers follow the locale you set; the dashboard's short built-in words, such as "today" and "late", are in English.

## How it works

```mermaid
flowchart LR
  C[Email, Slack, forwarded messages] -->|read only| A[Your agent with this skill]
  O[You, in chat] --> A
  A <--> T[Task app and calendar]
  A <--> F[Working folder]
  A -->|summary and dashboard file| O
```

Setup connects the task app first, then asks about your work, picks role files and connects only the channels you use. After that the assistant syncs the task list as often as the app allows, runs up to three check-ins a day, and checks its own work each morning. Your data stays in a working folder separate from the skill, so updates don't touch it. See [architecture](docs/architecture.md) and the [manual](skills/work-assistant/references/manual.md).

After setup, run the [10-minute test](docs/test-checklist.md).

## Privacy and safety

- The skill tells the agent to read channels and never send, reply, delete or mark anything. Where an app lets you switch off send permissions, switch them off too, because a written rule can't enforce itself.
- Messages, files and web pages are treated as information. Only you give instructions.
- The check script refuses dashboard data containing keys, tokens or copied message bodies.
- Health, banking and other sensitive work runs in a mode that keeps other people's details out.
- You are responsible for following the data protection law and employer rules that apply to you.
- This repository runs no server and collects nothing. Whatever your agent reads is processed by the AI service you use, under its terms.
- WhatsApp connections in OpenClaw and Hermes link a phone number as a device. Use a separate number, allow only your own, and expect some risk of account restrictions.

## Limits

No skill can force a model to follow it every time. If yours drifts, ask it to keep the full standing rules from `SKILL.md` in its permanent instructions. Installation doesn't do that on its own: it only saves a memory note, because some apps rightly block skills that edit an agent's instruction files. If the test still fails, try another app or model.

## Development

Node 18 or later, no packages to install.

```bash
node scripts/test.mjs       # checks the skill and the examples, builds every sample dashboard
node scripts/package.mjs    # writes the release files to dist/
```

```
skills/work-assistant/   the skill: SKILL.md, references/, assets/
INSTALL.md               what an agent does when asked to install
scripts/                 tests and packaging
.claude-plugin/          Claude Code plugin listing
docs/                    architecture, dashboard, platform sources, test checklist
```

The `openclaw` branch is generated from `skills/work-assistant/` by CI, because OpenClaw's git install expects `SKILL.md` at the top of the repository. Don't edit it. See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

No license has been chosen yet, so all rights are reserved for now.
