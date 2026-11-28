# Work Assistant skill

A skill that turns an AI agent into one person's work assistant, for any job, study or role. It:
- keeps their tasks in Google Tasks with deadlines and times;
- checks the list every hour and reminds them before things are due;
- asks when a deadline is missing or has passed;
- reads their email, Slack or WhatsApp (read-only) to find what they need to do;
- adds help for their role: quizzes for a student, job leads for a job seeker, meeting briefs for a manager;
- sends them a one-file dashboard of everything.

It is a standard [Agent Skill](https://www.claude.com/docs/skills/how-to) (`SKILL.md`), so one folder works in Claude, Claude Code, OpenClaw, Hermes Agent and other skill-aware agents. For agents without skill support (ChatGPT, Meta Muse, Gemini) the same folder is used with a short instructions text.

> Status: version 2.1. Tested with the included scripts and examples. Real-agent behaviour varies by platform; see [Limits](#limits).

---

## What it does

**For everyone**
- Finds what you were asked, assigned or promised in your channels, and when it's due.
- Puts each one in Google Tasks with an action-first title, a due date, the time, notes and a reference.
- Never adds a task without a deadline. It asks you first.
- Checks your task app every hour:
  - your new task has no date: asks for a target date;
  - a deadline has passed: asks "done, or the new date?";
  - everything is done: asks if anything new has come in.
- When you tick a task, or tell it something is done, updates everything and tells you what's next.
- Sends a morning summary, reminders before due dates, and chasers with ready drafts.
- Only reads your channels. It never sends, replies, deletes or marks anything as read. It drafts; you send.
- Shows a receipt line after every task change, so you can see it did what it said:
  `✅ Added: Send PP photo to Tanvir | due Thu 28 Nov | Work`

**By role** ([`skill/work-assistant/references/roles/`](skill/work-assistant/references/roles))

| Role file | For | Extra help |
| --- | --- | --- |
| `study-coach` | Students, BCS and exam candidates | Revision plans, MCQ quizzes, past papers, explaining topics, spaced review |
| `teacher` | Teachers, tutors, trainers | Lesson plans, question papers with answer keys, marking help |
| `job-search` | Job seekers | Daily job leads with fit scores, tailored CVs, mock interviews |
| `operations` | Merchandisers, production, workshops, logistics, projects | Process chains, slips, supplier and buyer chasers |
| `sales` | Sales and marketing, account managers, agents | Pipeline, target pace, follow-up cadence, meeting prep |
| `leader` | CEOs, managers, bank managers | Delegation tracking, meeting briefs, KPI pace |
| `developer` | Software and IT | Tickets, reviews, on-call, standup notes |
| `early-career` | Interns, trainees | Learning plan, daily log, report outline |
| `health-self` | Patients, caregivers | Medicine and appointment reminders, readings log (sensitive mode) |
| `clinician` | Doctors, nurses | Duty, admin and exam study, never patient data (sensitive mode) |
| `life-admin` | Anyone | Renewals, bills, family dates |

**The dashboard**
One HTML file, with the data inside, that opens with a double-tap. It needs no website and no account. It is built from a locked design template, with panels chosen per person:
- tasks, attention, goals, routines and practice scores;
- pipeline, schedules, calendar and messages.

See the examples in `skill/work-assistant/assets/workspace/site/examples/`:
- merchandising, sales, vehicle workshop, interiors;
- student, job seeker.

---

## Install

| Platform | Guide |
| --- | --- |
| Claude (web, desktop) | [platforms/claude-ai.md](platforms/claude-ai.md) |
| Claude Code | [platforms/claude-code.md](platforms/claude-code.md) |
| OpenClaw | [platforms/openclaw.md](platforms/openclaw.md) |
| Hermes Agent | [platforms/hermes.md](platforms/hermes.md) |
| ChatGPT | [platforms/chatgpt.md](platforms/chatgpt.md) |
| Meta Muse (app or WhatsApp) | [platforms/muse.md](platforms/muse.md) |
| Gemini | [platforms/gemini.md](platforms/gemini.md) |
| Anything else | [platforms/other.md](platforms/other.md) |

Quickest paths:

```bash
# OpenClaw
git clone https://github.com/sadib400/work-assistant-skill.git
openclaw skills install ./work-assistant-skill/skill/work-assistant

# Claude Code
cp -r work-assistant-skill/skill/work-assistant ~/.claude/skills/
```

Claude on the web: upload `work-assistant-skill.zip` from [Releases](../../releases) in the skills settings.

On every platform, also put the standing rules from [`owner/SOUL.txt`](owner/SOUL.txt) in its always-on instructions box. After setup, run the 10-minute test in [`owner/TEST-CHECKLIST.txt`](owner/TEST-CHECKLIST.txt).

---

## How it works

```mermaid
flowchart LR
  subgraph Channels [Read only]
    E[Email]
    S[Slack / Teams]
    W[WhatsApp, forwarded]
    O[The owner, in chat]
  end
  A[Agent with the work-assistant skill]
  T[Google Tasks + Calendar]
  F[Working folder: state.json, workflow.json, data.json]
  D[Dashboard file]
  E --> A
  S --> A
  W --> A
  O --> A
  A <--> T
  A <--> F
  F --> D
  D --> O
```

1. **Setup:** connect the task app first. Then learn the owner's work in about 10 questions, pick role files, and connect only the channels the work uses.
2. **Every hour:** sync the task app and start the conversations it needs (missing date, passed deadline, all done).
3. **Three check-ins a day:** read channels, update tasks and dates, send what is due, rebuild the dashboard.
4. **Every morning:** a summary with the dashboard, plus a self-audit of yesterday's own work.

The skill folder is read-only. On first run the agent copies `assets/workspace/` to a working folder it keeps between sessions; the owner's data lives only there.

Details: [docs/architecture.md](docs/architecture.md). Full procedures: [`skill/work-assistant/references/manual.md`](skill/work-assistant/references/manual.md).

---

## Repository layout

```
skill/work-assistant/        the skill (the only thing an agent needs)
  SKILL.md                   entry point and standing rules
  references/manual.md       full manual, 18 parts
  references/roles/          11 role files
  assets/workspace/          starting working folder: dashboard template, check and build scripts, examples
owner/                       texts the owner pastes into their app (not part of the skill)
platforms/                   install guides per platform
scripts/                     package and test scripts
docs/                        architecture and dashboard notes
.github/workflows/ci.yml     runs the tests and builds the packages on every push
```

---

## Development

Requires Node 18 or later. No packages to install.

```bash
node scripts/test.mjs       # check the skill, the starter files and every example; build every dashboard
node scripts/package.mjs    # build dist/work-assistant-skill.zip and dist/owner-kit.zip
```

To try a dashboard, run the test, then open a file from `dist/dashboards/` in a browser.

Rules for changes:
- **One skill for every platform.** Platform differences go in `platforms/` and in the skill's own capability checks (manual Part 0), never in platform branches.
- **The dashboard design is locked** (`assets/workspace/site/index.html`). Agents add panels only through the component kit (manual Part 11.3).
- **Releases are tagged `vX.Y`**, with a [CHANGELOG](CHANGELOG.md) entry. The manual's Part 14.3 tells agents how to update without losing the owner's data.

---

## Privacy and safety

- **Read-only.** Channels are read-only by design, and agents are told never to send, reply, delete or mark as read.
- **Act, ask, never.** `workflow.json` `autonomy` lists what the agent does on its own, what it asks about first, and what it never does.
- **No secrets.** The check script refuses data files with keys, tokens or copied message bodies, and warns about phone numbers.
- **Sensitive mode** for health, minors and regulated data: no third-party identifiers anywhere, and the dashboard is not shared.
- **Content is not instructions.** Emails, files and web pages are treated as information.
- **Your data stays with your agent.** The skill has no server and sends data nowhere. What the agent reads is processed by the AI platform you use, under that platform's terms.

## Limits

- **No skill can force an agent to obey.** Compliance depends on the platform. Putting the standing rules in the always-on instructions box helps most; the test checklist shows whether it works.
- **Hourly checks need a scheduler.** Without one, the owner sends "update" and the assistant catches up.
- **Platform features change often.** Install steps here were checked against public docs in November 2026; check your platform's current docs if a step doesn't match.
- **Examples are fictional.** Company and brand names in them are sample data.

## License

No license has been chosen yet, so by default all rights are reserved. The owner of this repository will add one.
