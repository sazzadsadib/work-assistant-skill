# Contributing

- Keep one skill for every platform. Put what differs in `references/platforms/` and, for installation, `INSTALL.md`.
- Check platform facts against the vendor's documentation and say when you checked.
- Keep it international: no country-specific defaults, no real people or companies. Examples use made-up data from different places.
- Don't change the dashboard design in `site/index.html`. Add panels with the component kit.
- Installing must not require the person to edit files or paste text, except where their app leaves no other way.
- The skill must not tell an agent to edit its own configuration or instruction files. Security scanners treat that as dangerous, with good reason. Use the app's memory feature.
- Keep the `SKILL.md` description at 160 characters or less.
- Save files as UTF-8. On Windows PowerShell 5.1, reading and rewriting a file with the default cmdlets can garble non-English text; the test looks for that.
- Write plainly. The test rejects long dashes in Markdown and text files.
- Run `node scripts/test.mjs` before a pull request, and add a line to `CHANGELOG.md`.

The `openclaw` branch is written by CI. Don't commit to it.
