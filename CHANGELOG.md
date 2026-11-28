# Changelog

## v2.1 (2026-11-29)

First public release.

- Standard Agent Skill layout: `SKILL.md`, `references/`, `assets/`.
- 16 standing rules, including the task gate (no task without a due date), receipts after every task change, and act/ask/never autonomy.
- Task app first: Google Tasks by default; hourly sync with missing-date, passed-deadline and all-done conversations.
- Read-only channels: email, Slack/Teams, forwarded WhatsApp; intake by conversation when there are none.
- One-file dashboard with a locked design, 17 built-in panels and a custom panel kit.
- `check.mjs` (schema, timezone, secrets, private folders, read-only channels, task rules) and `build.mjs` (refuses to build if the check fails).
- 11 role files, learning engine with spaced review, sensitive mode.
- 6 examples: merchandising, sales, workshop, interiors, student, job seeker.
- Owner texts (`owner/`) and install guides for Claude, Claude Code, OpenClaw, Hermes, ChatGPT, Muse, Gemini and others.
