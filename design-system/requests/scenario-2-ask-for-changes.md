# Scenario 2: Ask for changes at the plan and at the review (built)

Same story as Scenario 1 (PROJ-118, fake data). This time the person does not approve straight away. At **HITL 2 (plan)** and at **HITL 3 (code review)** they ask AAVA for changes, AAVA revises and brings the result back to the same gate, and only then does the person approve.

Source: PRD "Alpha MVP Scenario - Overview", step 7 (process-specific HITL: "a conversation-based refinement loop with the node being re-executed with the user inputs", designer sets the max refinement loops), step 6 iii (extra information at any step), the Refinement row in Cross-cutting requirements ("Request changes revises the same branch and PR with context kept. No restart"), Session durability, and the HITL row in the AAE metrics (decision, reason, wait time per gate). Wireframe: the Review card has Request changes; a "Changes requested" banner says "I'm revising and will bring it back here" with Undo.

## Steps

Stages 0 to 3 are unchanged from Scenario 1 (empty Home, HITL 1 confirm the story, choose a process, analysis and plan run by themselves).

| # | Screen | Who acts | Inbox |
|---|---|---|---|
| 4 | **HITL 2: Plan approval, round 0.** Plan, sources, "0 of 3 changes used". Person writes what to change. | Person | Approve |
| 4a | **Revising the plan** (automatic, about 4 s). AAVA re-runs only the Plan step with the person's note. Banner "Changes requested: AAVA is revising". Pause, resume and kill still work. | AAVA | Running |
| 4b | **HITL 2 again, round 1.** Revised plan with the change marked as new or changed, the person's note and AAVA's reply in the thread, "1 of 3 changes used". The person can ask again (up to the limit), approve, or reject. When the limit is used, only Approve and Reject remain. | Person | Approve |
| 5 | Code, compile, unit tests (automatic, as in Scenario 1, now including the extra plan step) | AAVA | Running |
| 6 | **HITL 3: Code review, round 0.** Diff, tests, build log, preview. Person writes what to change. | Person | Review |
| 6a | **Revising the code** (automatic). AAVA edits the same feature branch, recompiles and re-runs tests. Context from the plan and the earlier note is kept. No restart. | AAVA | Running |
| 6b | **HITL 3 again, round 1.** Updated diff showing what changed since the last version, fresh build and test result, "1 of 3 changes used". Approve and open PR, ask again, or stop. | Person | Review |
| 7 | PR handed off, same as Scenario 1. The PR summary and the record list both change requests. | Person opens the PR | Done 1 |

Run record and PR summary: the decisions table gets two more rows ("Plan: changes requested", "Code review: changes requested") with the reason, who, wait time and time, then the final approvals. Retries are still 0 and first-pass build and test is unaffected.

## Flow (top-down, HITL gates in blue)

```mermaid
flowchart TD
    A([Person enters story ID PROJ-118]) --> B[Fetch story and load repo]
    B --> G1{{"HITL 1: Confirm the story"}}
    G1 -->|Confirm| C[Choose a process: UI Component Builder]
    C --> D[Analysis, design notes, draft plan]
    D --> G2{{"HITL 2: Approve the plan<br/>round n of 3"}}
    G2 -->|Approve| E[Write code on feature branch]
    G2 -->|Ask for changes, n below 3| R1[AAVA revises the plan<br/>re-runs the Plan step with the note]
    R1 --> G2
    G2 -->|Reject| X1([Run stopped, branch kept])
    E --> F[Compile in CI and CD]
    F --> H[Unit tests in CI and CD]
    H --> G3{{"HITL 3: Code review<br/>round n of 3"}}
    G3 -->|Approve and open PR| I[Open PR and write back to Jira]
    G3 -->|Ask for changes, n below 3| R2[AAVA revises the same branch<br/>recompile and retest, context kept]
    R2 --> G3
    G3 -->|Stop run| X2([Run stopped, branch kept, no PR])
    I --> J([Hand off: person reviews and merges outside AAVA])

    classDef hitl fill:#dbeafe,stroke:#1d4ed8,color:#0f172a;
    classDef loop fill:#fef3c7,stroke:#b45309,color:#0f172a;
    class G1,G2,G3 hitl;
    class R1,R2 loop;
```

Blue = human decision point. Amber = the new refinement loop (what this scenario adds).

## What the person sees at the loop

- A counter at each gate: "N of 3 changes used" (3 is the default max; the process designer sets it, per PRD step 7).
- Asking for changes keeps the thread of earlier notes and replies. The note is the reason recorded for the audit trail.
- While AAVA revises, the gate becomes a running view with a banner and the same pause, resume and kill controls. The inbox shows Running, then back to Approve or Review.
- On return: what changed since the last version is marked (new or changed plan steps; diff since last round).
- At the limit: the ask box is replaced by a message ("You have used all 3 changes") with Approve or Reject (plan) or Approve or Stop (review).
- Sending a change request goes straight to the revising view, so there is no undo for it (approve behaves the same today).
- Leaving the gate open for hours does not lose the run or the thread (nothing is sent anywhere; state is in memory in the demo).

## Build plan (after approval, on this branch)

- `app/_sample/journey.ts`: add the revising stages and round counter, plus the revised plan (adds a step "Add a test for the 768 px tablet width") and the revised diff (spacing change), with fake timings.
- `app/_features/frame/WorkspaceFrame.tsx` and `workspace-context.tsx`: carry `round` per gate and a `requestChanges(note)` action that moves to the revising stage and back. (Frame files: this is a small extension, flagged for the frame owner in the PR.)
- `app/_features/gate-plan/PlanGate.tsx` and `app/_features/gate-review/ReviewGate.tsx`: send the note through the journey instead of keeping it local, show the thread, counter, "what changed" marks and the limit state.
- `app/_features/run-shell/RunningView.tsx`: "revising" copy and banner.
- Decisions list on the context panel and PR hand-off summary show the change requests.
- Reuse only existing patterns and components (DecisionCard, Thread, PromptInput, Plan, DiffView, Alert, Badge). Anything missing becomes a `ds-request`, not a workaround.
- Checks before the PR: `npm run lint`, `npx tsc --noEmit`, `npm run build`, contrast in light and dark, 390 px phone check.

## Decisions taken (approved with these assumptions)

1. **Rounds in the demo.** Script exactly one round at each gate (plan, then review) and let the person use the free text box for more up to 3, or only allow the scripted round?
2. **Edit vs ask.** The PRD says "approve, edit, reject" at the plan. I treat "edit" as asking for changes in the conversation (as in the wireframe), not editing plan steps by hand. OK?
3. **Limit shared or per gate?** I assume 3 per gate, not 3 for the whole run.

## Not in this scenario

Guardrail block, build or test failures and retries, escalation, tracker errors, pause or resume deep dive, run record screen, process library browse.
