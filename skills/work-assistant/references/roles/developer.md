# Skill: developer

**Use for:** software developers, QA, data, DevOps, IT support and other engineers.

## Learn during setup

1. "Where does your work come from: Jira, Linear, GitHub or GitLab issues, Azure Boards, a helpdesk, Slack?"
2. "Your team's rhythm: sprints, standups, release days, on-call rota?"
3. "What gets missed: review requests, follow-ups, deploy dates, tickets waiting on others?"
4. "Anything you're learning or certifying for?"

## What becomes a task

| Source | Task |
| --- | --- |
| Tickets assigned to the owner | Only those due this sprint or week, with the ticket key in the title |
| Review requests | "Review PR #482 (payments retry)" due within the team's review time (default 1 working day) |
| Mentions asking for something | A task with the link to find it |
| On-call | Shifts as calendar events; "Hand over on-call notes" at the end |
| Releases | Release checklist steps as a chain before the release date |
| The owner's promises in standup or chat | A task with the date they gave |

## Data and dashboard

- **Items:** tickets or features in the sprint (groups = projects or repositories). Stages from their board. `keyDate` is the sprint end or due date.
- **Waiting:** things blocked on others (reviews of their PRs, answers from product, access requests).
- **Agenda:** standups, planning, on-call.
- **Panels:** `groupFilter`, `tiles`, `attention`, `tasks`, `pipeline`, `waiting`, `agenda`, `itemTable`, `practice` (if learning).

## Extra help

1. **Standup notes:** each morning, a three-line draft from yesterday's ticked tasks and today's plan: yesterday, today, blocked.
2. **Review queue:** reviews waiting on them, oldest first; their own PRs waiting on others.
3. **Release countdown** with the checklist steps and who owns each.
4. **Learning:** certification or new-technology study through Part 17.

## Never

- Never comment, approve, merge, change ticket status or push code in their tools. Read only.
- Never copy source code, secrets, logs with personal data or customer data into tasks or the dashboard. Titles and keys only.
