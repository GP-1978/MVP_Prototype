# Handoff: AAVA Alpha MVP prototype

Last updated after Scenario 1 (happy path) was merged to `main`.

## What this is

A design-system base (Next.js 16 App Router, TypeScript, shadcn/ui Base UI + AI Elements, Tailwind v4, Lucide, light/dark, WCAG 2.2 AA) with the **AAVA Alpha MVP** prototype built on top. Product idea (from the PRD): a story ID goes in, a reviewed pull request comes out, and humans approve only at HITL gates.

## Read first (in this order)

1. `CLAUDE.md` (project rules, always apply) and `design-system/manifest.md` (what you may use).
2. `docs/source-of-truth/README.md`: **the PRD** (`alpha-mvp-prd.pdf`) and **the HTML wireframe** (`aava-unified-inbox-wireframe.html`). "Refer to the PRD / the HTML" always means these two files. They are NOT in Git; get them from Gautam and save them in that folder (git-ignored).
3. `design-system/requests/scenario-1-happy-path.md` (what Scenario 1 does) and `design-system/requests/alpha-mvp-screen-plan.md` (original task plan).

## How we work (agreed with Gautam)

- **Scenario by scenario**, not many disconnected screens. The inbox shows only the current scenario's run; empty or zero where there is no data.
- For each scenario: **write the steps, draw a top-down flow diagram from the PRD with HITL gates marked, get approval, then build.** Never build before the diagram is approved.
- One branch per scenario: `screen/scenario-N-<name>`. Never work on `main`. Commit, push, open a PR, merge.
- All content is fake. Never real client or personal data. Sample data lives only in `app/_sample/`.
- Do not edit `components/ui`, `components/ai-elements`, `components/patterns`, `app/globals.css` or `design-system/` (except the scenario write-up files in `design-system/requests/`). If a component or token is missing, stop and raise it as a `ds-request` for the design-system owners.
- Checks before every PR: `npm run lint`, `npx tsc --noEmit`, `npm run build`, plus a contrast check in light and dark and a 390 px phone check (no horizontal overflow).

## What is built (on `main`)

Scenario 1, the happy path, PROJ-118 "Order summary card, responsive layout":

| Stage | Screen | Code |
|---|---|---|
| 0 | Empty Home, New run | `app/_features/inbox/`, `app/_features/new-run/NewRunSheet.tsx` |
| 1 | HITL 1: confirm the story | `app/_features/gate-story/StoryGate.tsx` |
| 2 | Choose a process (a choice, not a gate) | `app/_features/gate-process/ProcessGate.tsx` |
| 3 | Analysis, design, plan (automatic) | `app/_features/frame/RunningView.tsx` (via `RunView.tsx`) |
| 4 | HITL 2: approve the plan | `app/_features/gate-plan/PlanGate.tsx` |
| 5 | Code, compile, tests (automatic) | running view |
| 6 | HITL 3: code review | `app/_features/gate-review/ReviewGate.tsx` |
| 7 | PR #483 handed off | `app/_features/pr-handoff/PrHandoff.tsx` |

How it works
- `app/_sample/journey.ts` holds the run at each stage (`runAt(stage, tick)`), the auto-advance timings and the ids.
- `app/_features/frame/WorkspaceFrame.tsx` holds the journey state and timers. `workspace-context.tsx` exposes `runs`, `stage`, `advance`, `goToStage`, `restart`.
- `app/_features/frame/RunView.tsx` picks the view from the live run's status.
- `app/_sample/api.ts` is the only data entry point (`getRun`, `listRuns`, `listConnections`). Old sample runs for later scenarios are in `app/_sample/later-scenarios.ts` (unused for now).
- Profile menu has **Restart demo**. State is in memory, so a browser reload also restarts.

## What is next (each needs write-up, diagram, approval, then build)

Proposed order, all from the PRD:
2. Ask for changes at the plan or the review (change request, AAVA revises, back to the gate).
3. Guardrail blocks the run (flagged review, confirmation before approving).
4. Build fails 3 times, then escalation (the PRD's extra HITL).
5. Tracker down, or story not found.
6. A step fails mid-run: retry, pause, resume, kill (platform HITL).

Also open: run record screen (P4-A), a responsive and contrast scan over the real routes (extend `scripts/contrast-scan.js`), the demo script, and the process library browse and search (not built).

## Known gaps and open decisions

- `components/patterns/PreviewFrame.tsx` line 71 uses `Button render={<a/>}` without `nativeButton={false}`: Base UI warns in the console. Needs a `ds-request`.
- Decision buttons sit below long content in `DecisionCard`, and `RunCard` "See every step" link styling: also `ds-request` candidates.
- Approve rule for flagged guardrail or failing tests: recommendation is a confirmation dialog only when flagged or failing. Not yet agreed.
- Four earlier open decisions: Play mode, metrics, escalation card, preview frame. Pause/resume/kill rules still need review. Team names and the design-system owner are not set.

## Gotchas

- Next.js 16 with Cache Components: dynamic routes need `generateStaticParams`, `params` is a Promise, wrap in `<Suspense>`.
- Base UI `Button` with `render={<a/>}` needs `nativeButton={false}`.
- Never fade text with opacity and never use `border-border` as a control border (breaks AA contrast). Run `npm run check:contrast` after changing a colour token.
- macOS `sed -i` needs `-i ''`.
- `.claude/launch.json` is local only; do not commit it.

## Prompt to start the next session

Paste this into Claude Code opened in the repo:

```text
Read CLAUDE.md, docs/HANDOFF.md and docs/source-of-truth/README.md. "The PRD" and "the HTML" are the two files named in docs/source-of-truth/README.md. They are not in Git: if they are not in that folder, ask me to upload them first and save them there. Scenario 1 (happy path) is built and merged. We build scenario by scenario: for Scenario <N>, first write the steps and draw a top-down flow diagram from the PRD with HITL gates marked, and wait for my approval before building. Work on branch screen/scenario-<N>-<name>, never on main. Do not edit components/ui, ai-elements, patterns, globals.css or design-system/. Start with Scenario 2 (ask for changes at plan and review).
```
