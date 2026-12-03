# Alpha MVP — screen build plan (for approval)

What this is: **how** we turn the approved screen list (`alpha-mvp-screens.md`) into real screens, how the files are laid out, and how the work is **split between people** so nobody blocks or collides with anyone else.
Nothing here is built yet. After approval: Phase 0 first, then the tasks in parallel.

Assumption: "profile structure" in the request means the **folder and file structure** of the app. If you meant user profiles or roles, tell me and I'll add that.

---

## 1. The approach in five rules

1. **Screens only assemble; they never invent.** Everything comes from `@/components/ui`, `@/components/ai-elements`, `@/components/patterns` (see `CLAUDE.md`). A missing part is a request to the design-system owners, not a workaround.
2. **One run route, many views.** All run screens live at `/runs/[id]`. The run's `status` decides which view shows (story confirmation, plan approval, code review ...). This mirrors your HTML: the inbox list stays put while the middle panel changes.
3. **Sample data behind a small data layer.** Screens call `getRun(id)` / `listRuns()`, never import raw fixtures. Later, real APIs replace those two functions and no screen changes.
4. **Placeholder wiring first.** Phase 0 creates *every* screen file as a placeholder and wires them all in. After that, each person only edits **their own files**: no shared file is touched, so there are no merge conflicts.
5. **Vertical slices, shown early.** First the happy path end to end (inbox → run → plan → review → PR), then the start of the flow, then failure, access and audit. After each slice we look at it together.

---

## 2. Folder structure

```
app/
  page.tsx                       → redirects to the inbox route (replaces today's redirect to /patterns)
  (auth)/
    layout.tsx                   AuthLayout wrapper
    login/page.tsx               A1  Sign in
    connect/page.tsx             A2  Connect your tools
  (workspace)/
    layout.tsx                   ★ Phase 0: WorkspaceLayout = sidebar | inbox | detail | context panel
    page.tsx                     B1  Home (inbox), detail empty
    new/page.tsx                 B2  New run: story ID (sheet over the inbox)
    runs/[id]/
      page.tsx                   ★ Phase 0: <RunView run={…}/> picks the view by status
      record/page.tsx            D1  Run record (audit and metrics)
    settings/trackers/page.tsx   Settings → connected trackers (reuses A2)
  _features/                     ONE FOLDER PER TASK — the only place people work
    inbox/                       P1-A  InboxList, greeting, tabs, Play mode
    run-shell/                   P1-B  header, RunControls, context panel (Run / Context / Code)
    gate-story/                  B3    story confirmation
    gate-process/                B4    choose a process
    gate-plan/                   C2    plan approval + refinement thread
    gate-review/                 C3    code review (diff, tests, build, preview)
    gate-escalation/             C4    escalation
    pr-handoff/                  C5    PR handed off
    new-run/                     B2    story ID entry
    access/                      A1, A2, settings
    record/                      D1    run record
  _sample/                       ★ Phase 0: types + fake data + getRun / listRuns
    types.ts   data.ts   api.ts  (+ one file per task if it needs extra fixtures)
```

★ = built in Phase 0 by one person. Everything under `_features/<task>/` is owned by exactly one person at a time.
Screens live under `app/` only; nothing in `components/` or `design-system/` changes (owners only).

### How a run screen is chosen

| `run.status` | View shown in the middle panel | Task |
|---|---|---|
| `story-fetched` | Confirm the story | B3 |
| `choosing-process` | Choose a process | B4 |
| `running`, `paused`, `failed` | Run in progress | P1-B |
| `awaiting-plan` | Plan approval | C2 |
| `awaiting-review` | Code review | C3 |
| `escalated` | Escalation | C4 |
| `completed` | PR handed off | C5 |

The right-hand context panel (Run / Context / Code) and the header are the same for every status (P1-B).

---

## 3. Sample content

A single module, clearly fake, with **two scenarios** from one invented project:
1. **Happy path:** UI story `PROJ-123` "Empty cart state" → React process → plan approved → review with a preview → PR #482.
2. **Failure path:** a story whose build fails three times → node failure and retry → escalation.

Plus 6–8 inbox items in different statuses so Home looks like your HTML. No real client or personal data.
`getRun(id)` and `listRuns()` are the only functions screens use.

---

## 4. Tasks

Effort is a rough guide with Claude Code doing the typing: **S** ≈ half a day, **M** ≈ a day, **L** ≈ two days. Each task builds *all* states (loading, empty, error, success), light and dark, and works from phone to wide desktop.

### Phase 0 — Foundation (one person; everyone else waits for it)

| ID | Task | Output | Size |
|---|---|---|---|
| F0.1 | Route skeleton and `(workspace)` layout | Real routes; sidebar (Home, My runs, Completed, Settings), profile menu, New run button; inbox list left, detail middle, context panel right; panel open/close and widen | M |
| F0.2 | Sample data and data layer | `types.ts`, `data.ts`, `api.ts` with both scenarios | S |
| F0.3 | `RunView` switch and placeholders | Every screen file exists and shows "To build: <task id>"; all wired | S |
| F0.4 | Team setup | PR template with the checklist, CODEOWNERS for screen folders, `ds-request` issue label, task issues created | S |

Phase 0 ends with `main` showing the whole app shape with placeholders. **Then the tracks below start in parallel.**

### Phase 1 — Slice 1: the happy path

| ID | Screen | Depends on | Size | Done when |
|---|---|---|---|---|
| P1-A | **B1 Home (inbox)**: greeting, tabs with counts, rows by status, queue reorder, Play mode, empty and loading | F0 | M | Matches your HTML layout; selecting a row opens the run |
| P1-B | **Run shell + C1 Run in progress**: header with chips, `RunControls`, `RunTimeline`, `ActivityList`, context panel with Run / Context / Code | F0 | L | Running, paused, failed (retry), waiting states; kill asks first |
| P1-C | **C2 Plan approval** with the refinement conversation and loop counter | F0 | M | Approve / edit / reject; "2 of 3"; limit reached state |
| P1-D | **C3 Code review**: diff (split and inline), tests, build log, preview, guardrail alert | F0 | L | Pass, one failing test, guardrail flagged and blocked, no preview |
| P1-E | **C5 PR handed off**: link, summary, results, decisions, tracker write-back | F0 | M | PR open; write-back done and failed |

**Review point:** walk the happy path together.

### Phase 2 — Start of the flow

| ID | Screen | Depends on | Size |
|---|---|---|---|
| P2-A | **B2 New run: story ID** (source auto-detected, fetching, not found, tracker down) | F0 | M |
| P2-B | **B3 Confirm the story** (grounded on repo, failed retrieval) | F0 | M |
| P2-C | **B4 Choose a process** (ranked matches, browse and search, none match) | F0 | M |

### Phase 3 — Failure and access

| ID | Screen | Depends on | Size |
|---|---|---|---|
| P3-A | **C4 Escalation** (stack trace, attempts, fix manually / retry / stop) plus the failed and blocked states | P1-B | M |
| P3-B | **A1 Sign in, A2 Connect your tools, Settings → trackers** | F0 | M |

### Phase 4 and 5 — Audit and polish

| ID | Task | Depends on | Size |
|---|---|---|---|
| P4-A | **D1 Run record**: metrics, chart, steps table, tools, grounding, audit trail | F0 | L |
| P5-A | Responsive pass (phone, tablet, desktop), light and dark, full contrast scan, empty / error states sweep | all | M |
| P5-B | Demo script, `/handoff` write-ups per flow, known gaps list | all | S |

---

## 5. How to split the work between people

**The rule:** one person per task folder; nobody edits another person's folder or the Phase 0 files. Any shared need goes through the owner of that file or the DS owners.

### Four tracks

| Track | Tasks | Needs |
|---|---|---|
| **A — Frame and inbox** | F0 (all), P1-A, P1-B | Owns the shell; first to merge |
| **B — Gates** | P1-C, P1-D, P1-E, then P3-A | Starts when F0 is merged |
| **C — Start of flow and access** | P2-A, P2-B, P2-C, P3-B | Starts when F0 is merged |
| **D — Audit and polish** | P4-A, then P5-A, P5-B | P4-A starts after F0; polish at the end |
| **DS owner (on call, any person)** | New-component and fix requests | Answers within a day |

### If you split it differently

| People | Suggested split |
|---|---|
| **2** | You: Track A, then C. Teammate: Track B, then D. |
| **3** | You: A. Teammate 1: B. Teammate 2: C, then D. |
| **4** | One per track A, B, C, D. |
| **1 (just you)** | Phases in order; each phase ends with a review. |

**While Phase 0 is being built** (about a day), the others can read the manifest and the docs site, review the screen list, and write their task's sample content in a scratch file so they are ready to start.

---

## 6. Working agreements

- **Branches:** `screen/<task-id>-<short-name>` (for example `screen/p1-c-plan-approval`), cut from the latest `main`. Pull `main` every morning.
- **PRs:** one task per PR, small enough to review in one sitting. Vercel posts a preview link in each PR.
- **Reviews:** each PR gets one reviewer who is not the author, plus a DS owner if any component, token or `design-system/` file is touched (CODEOWNERS enforces it). Nobody merges their own PR.
- **A missing component or token:** open an issue labelled `ds-request`, say what screen needs it, and continue with another task. Don't build around the gap.
- **Daily check-in (15 min):** what I finished, link to the preview, blockers, component requests.
- **Merge order:** F0, then any order within a phase. If two PRs touch the same file, the later one rebases.

### Definition of done (copy into the PR template)

- [ ] Built only from the design system; no hard-coded colours or sizes; icons Lucide, 16px
- [ ] Loading, empty, error and success states all shown
- [ ] Works at phone, tablet and desktop widths, in light and dark
- [ ] Inputs have labels; keyboard and focus work
- [ ] `npm run lint`, `npm run build`, `npm run check:contrast` pass; `/ds-check` run
- [ ] Preview link in the PR; screenshots for light, dark and phone

### Using Claude Code on a task

Each task becomes a GitHub issue with a **task card**: the screen, its states, the components to use, the files it owns, and the done list. A teammate opens Claude Code in the repo and pastes:

```
Build task P1-C (Plan approval) from design-system/requests/alpha-mvp-screen-plan.md and
alpha-mvp-screens.md. Read CLAUDE.md and design-system/manifest.md first. Work only in
app/_features/gate-plan/. Use /build-from-prd rules. If a component is missing, stop and list it.
```

---

## 7. What I need from you to start

1. **Approve** this plan (or tell me what to change).
2. The four open decisions: Play mode in draft 1 (recommended: yes), metrics screen (recommended: single-run record only), escalation card (recommended: same card, three actions), preview frame (recommended: a preview URL, with an empty state for non-UI changes).
3. **Review the pause / resume / kill rules** on the Run controls docs page.
4. **OK to use one small, clearly fake sample-data module** in `app/_sample/`.
5. **Who is on the team** and which track each person takes (names or GitHub usernames), and who is the on-call DS owner.

## 8. What happens right after approval

1. I build **Phase 0** on one branch and merge it: routes, workspace layout, sample data, placeholders, PR template, labels.
2. I create **one GitHub issue per task** with its task card, assigned to the people you name.
3. The tracks start in parallel; I take Track A (or any track you give me).
4. After Phase 1 we review the happy path together, then continue with Phases 2–5.
