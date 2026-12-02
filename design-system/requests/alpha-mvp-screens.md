# Alpha MVP — proposed screen list, draft 1

Source: `Alpha MVP Scenario - Overview.pdf` (PRD), `AAVA-Unified-Inbox_New.html` (layout reference), and the components in `design-system/manifest.md`.
Persona: a developer or tech lead. Goal: **story ID in, reviewed PR out**, with a human only at the defined approval gates.
Nothing here is built yet. This is the list to approve before running `/build-from-prd`.

## 1. How the screens fit together

```
Access          /login ──► /connect
                              │
Workspace   /  (inbox) ◄──────┘        sidebar | inbox | conversation | context panel
                │
                ├─ New run  ► story ID ► confirm story ► choose process
                │
                └─ /runs/[id]   one route, its content follows the run's status:
                       running ► plan gate ► running ► code-review gate ► PR handed off
                                     └─ build/test fails 3 times ► escalation gate
                       /runs/[id]/record   the audited run record and metrics
Settings        /settings/trackers   (the same connection list as /connect)
```

The run screens (C1–C5) are **one route in the workspace shell**: the detail panel changes with the run's status, exactly like the inbox in your HTML. The right-hand panel (Run / Context / Code) stays the same across them.

## 2. Screens for draft 1 (12)

| # | Screen | Route | What the person does | Built from | States to show |
|---|---|---|---|---|---|
| A1 | **Sign in** | `/login` | Signs in with SSO | `AuthLayout`, `Button` | default, signing in, SSO error |
| A2 | **Connect your tools** | `/connect` | Sees Jira / ADO / GitHub / CI status, reconnects what is broken | `AuthLayout` (md), `ConnectionStatus` | all connected, needs reconnect, error, not connected |
| B1 | **Home (inbox)** | `/` | Sees what needs them, what is running, what is queued; opens one | `WorkspaceLayout`, `InboxRow`, `Tabs`, `PlayBar`, `EmptyState` | busy day, all caught up, loading, error |
| B2 | **New run: story ID** | `/new` (sheet from Home) | Enters PROJ-123 or a work item number; source auto-detected | `Dialog`/`Sheet`, `Field`, `InputGroup`, `Badge` | empty, fetching, not found, wrong project, tracker down |
| B3 | **Confirm the story** (gate 1) | `/runs/[id]` | Checks the fetched story and acceptance criteria, confirms or changes the ID | `DecisionCard`, `FieldList`, `Sources`, `Badge` ("grounded on repo X") | confirm, change ID, grounding failed (never silent) |
| B4 | **Choose a process** | `/runs/[id]` | Picks one of the ranked matches, or browses / searches the library | `ProcessMatchList`, `Command`, `ListPage` | matches found, none match (browse), searching, selected |
| C1 | **Run in progress** | `/runs/[id]` | Watches steps live; pauses, resumes or stops | `RunTimeline`, `RunControls`, `ModelBadge`, `ActivityList`, `Terminal`, `SidePanel` | running, paused, node failed (retry), waiting for you |
| C2 | **Plan approval** (gate 2) | `/runs/[id]` | Approves, edits or rejects the plan; refines in conversation (up to the loop limit) | `DecisionCard`, `Plan`, `Sources`, `Thread`, `PromptInput` | open, answered (with undo), refinement "2 of 3", limit reached |
| C3 | **Code review** (gate 3) | `/runs/[id]` | Reviews diff, tests, build and (UI changes) the rendered preview; approves, requests changes or stops | `DecisionCard`, `Tabs`, `DiffView`, `TestResults`, `Terminal`, `PreviewFrame`, `Alert` (guardrail) | all passing, one test failing, guardrail flagged, guardrail blocked, no preview (non-UI change) |
| C4 | **Escalation** (gate 4) | `/runs/[id]` | After 3 failed attempts, reads logs and attempts, then fixes manually, retries or stops | `DecisionCard` (3 actions), `StackTrace`, `Terminal` | build failed, tests failed, guardrail blocked run |
| C5 | **PR handed off** (gate 5) | `/runs/[id]` | Sees the PR link, summary, results and decisions; reviews and merges outside AAVA | `DetailPage`/`FieldList`, `TestResults`, `Table`, `ModelBadge`, `Button` | PR open, write-back to tracker done / failed |
| D1 | **Run record** | `/runs/[id]/record` | Audits the whole run: metrics, steps, tools, grounding, who approved what | `MetricTile`, `Chart`, `Table`, `ModelBadge`, `ActivityList` | loading, complete, run still in progress |

Plus one reuse: **Settings → Connected trackers** (`/settings/trackers`) is A2 inside the shell, no new design.

## 3. Deferred to draft 2 (out of draft 1)

- Metrics overview across many runs and the model comparison (GPT vs Claude vs Gemini): needs real data shape. Draft 1 has the single-run record (D1) only.
- Settings → Golden agents / process library management, Roles and access.
- The inline code editor from the HTML (not in the PRD).
- Anything the PRD lists as out of scope: multi-repo or multi-story runs, custom process authoring, auto-merge, deployment.

## 4. Decisions, with my recommendation

| Open decision | Recommendation | Why |
|---|---|---|
| Play mode in draft 1? | **Yes, on Home only** | It is in your HTML and the `PlayBar` is already built; cheap, and it shows the "one at a time" review idea. |
| Metrics screen in draft 1? | **Yes, the single-run record (D1); no cross-run dashboard** | The PRD says the whole run must be auditable and measured in AAE; the dashboard needs data we don't have. |
| Escalation gate: same card or own layout? | **Same `DecisionCard`, three actions** | One look for every gate; the extra detail is the `StackTrace` and attempt log inside it. |
| What does `PreviewFrame` embed? | **A preview URL; for the draft, a local sample page, and an empty state for non-UI stories** | It matches PRD step 11 ("rendered web app in case of a UI change"). |
| Pause / resume / kill rules | **Review the draft spec on the Run controls docs page** | Written from the PRD wording, not yet confirmed by you. |

## 5. Sample content (needs your OK)

There is no product data, so the screens need clearly fake content. Proposal: **one small module of sample data** (not a mock-data folder per screen) in `app/_sample/`, with two scenarios from the same fictional project:

1. **Happy path** — a UI story (`PROJ-123`, "Empty cart state"): fetch → confirm → UI Component Builder → plan approved → code review with preview → PR.
2. **Failure path** — a story whose build fails three times: node failure and retry → escalation.

All names, IDs and repos are invented; no real client or personal data.

## 6. Proposed build order (vertical slices)

1. **Happy-path slice:** B1 Home → C1 Run → C2 Plan approval → C3 Code review → C5 PR handed off. This proves the workspace, the gates and the right-hand panel end to end.
2. **Start of the flow:** B2 New run → B3 Confirm story → B4 Choose process.
3. **Failure path:** C4 Escalation, plus the C1 failed / paused states.
4. **Access:** A1 Sign in, A2 Connect your tools, Settings → Trackers.
5. **Audit:** D1 Run record.

After each slice: `npm run lint`, `npm run build`, `npm run check:contrast`, the page scan, and a look in light, dark, tablet and phone.

## 7. Rules the screens follow

Only `@/components/ui`, `@/components/ai-elements` and `@/components/patterns`; token classes only; every screen handles loading, empty, error and success; WCAG 2.2 AA in both themes; a missing component is flagged to the design-system owners, never worked around.
