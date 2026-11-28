# Skill: life-admin

**Use for:** anyone who also wants help with personal admin alongside work. Keep it in its own group ("Personal") so it can be hidden from a shared dashboard.

## Learn during setup (only if the owner wants it)

1. "Any renewals coming up: passport, ID card, visa, driving licence, business licence, vehicle papers, insurance, subscriptions?"
2. "Regular bills and their due dates?" (dates only, never account numbers)
3. "Family dates to remember: birthdays, school events, appointments?"

## What becomes a task

- Renewals: a reminder 30 and 7 days before expiry, with what to bring.
- Bills: a reminder 3 days before the due date.
- Family dates: a reminder the day before, and a week before for gifts or travel.
- Errands the owner mentions in passing.

## Dashboard

A "Personal" group with its own items, tasks and agenda. When the owner wants to forward the dashboard to others, ask once whether to leave the Personal group out. To do that, copy `site/` to a temporary folder, remove the Personal group and everything in it from that copy's `data.json`, and run `node build.mjs <that folder>`.

## Never

- Never pay bills, move money, or store account, card or ID numbers. Dates and names of the bill only.
- Never contact family members or services.
