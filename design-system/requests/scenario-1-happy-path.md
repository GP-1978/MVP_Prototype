# Scenario 1: Happy path (built)

One story ID goes in, the person confirms, approves and reviews at three gates, and a reviewed pull request comes out. Nothing fails. All content is fake sample data (`app/_sample/journey.ts`).

Source: PRD "Alpha MVP Scenario - Overview". The inbox holds only this one run; the other sample runs are kept in `app/_sample/later-scenarios.ts` for later scenarios.

**Story used:** PROJ-118 "Order summary card, responsive layout" (a UI change, so review has a diff and preview).

## Flow (HITL = human in the loop, from the PRD)

| Stage | Screen | Who acts | Inbox |
|---|---|---|---|
| 0 | Empty Home, New run | Person types a story ID | empty, 0 / 0 / 0 |
| 1 | **HITL 1: Confirm the story** | Person confirms | Decide |
| 2 | Choose a process (a choice, not a gate) | Person picks UI Component Builder | Decide |
| 3 | Analysis, design notes, plan (automatic) | AAVA | Running |
| 4 | **HITL 2: Approve the plan** | Person approves | Approve |
| 5 | Code, compile, unit tests (automatic) | AAVA | Running |
| 6 | **HITL 3: Code review** (diff, tests, build log, preview) | Person approves and opens PR | Review |
| 7 | PR #483 handed off, written back to Jira (a notification, not a gate) | Person opens the PR | Done 1 |

Platform controls (pause, resume, kill) are available while the run is in progress.

## Demo behaviour

- Running stages advance on their own (about 4 s each).
- Profile menu has **Restart demo** to go back to the empty Home.
- State is held in memory, so a browser reload also restarts.

## Not in this scenario

Ask for changes, reject, guardrails, failures and retries, escalation after 3 failed retries, tracker errors, run record, browsing the process library. Each gets its own scenario.
