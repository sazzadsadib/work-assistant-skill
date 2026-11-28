# Changelog

## Unreleased

- README rewritten as a step-by-step guide for each app, including where SOUL.md, memory and instructions live, Google setup, daily use and fixes.

## 2.2.1 (2026-11-29)

- Released under the MIT license.
- Removed two invisible byte order mark characters that the Hermes Agent install scanner reports, which would have blocked a community install.

## 2.2 (2026-11-29)

Fixed
- Part of the manual was saved with the wrong text encoding in 2.1: non-English examples, bullets and some symbols were unreadable.
- The check script didn't strip a byte order mark from JSON files.

Added
- One-message install: `INSTALL.md` tells the agent how to add the skill, save a memory note and start setup. The skill never edits agent instruction files.
- International defaults: dashboard dates and numbers follow a locale, the week can start on any day, phone number checks cover international formats.
- A note for each platform that the assistant reads: Claude app, Claude Code, OpenClaw, Hermes Agent, ChatGPT and Codex, Gemini, Muse, others.
- Light mode for apps that can't keep files.
- Rules for chat channels: short messages, no tables, nothing about the owner in group chats.
- Claude Code plugin listing, `openclaw` branch, Gemini package, one-file guide and dashboard template.
- Tests for garbled text, the description length, standard frontmatter and matching platform notes.

Changed
- Examples, sample data and defaults are no longer tied to any one country.
- Removed the `owner/` texts and per-platform guides; installation no longer needs them.
- The skill moved from `skill/` to `skills/work-assistant/`.
- The description is now short enough for claude.ai and OpenClaw.
- Documentation rewritten in plainer language.

## 2.1 (2026-11-29)

First public version: the skill, 11 role files, the one-file dashboard with six examples, owner texts and install guides.
