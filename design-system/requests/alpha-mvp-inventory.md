# Alpha MVP — component & interaction inventory (draft 2, shadcn foundation)

Sources: `Alpha MVP Scenario - Overview.pdf` (PRD) and `AAVA-Unified-Inbox_New.html` (layout reference).
Checked against the installed `components/ui`, `components/ai-elements` and `components/patterns` (shadcn/ui + AI Elements). Read from the HTML markup and script; not checked against a rendered screenshot.
Replaces draft 1 (written against Material UI).

Legend:
- ✅ **Available** — use as is (compose from existing components).
- 🟡 **Owner task, small** — a wrapper/pattern composed from components we already have, or a one-command install. No new design decisions.
- ❌ **Missing** — needs real component work or a decision.

## 1. Layout & shell
| HTML element | Status | Built from |
|---|---|---|
| Collapsible sidebar (full ↔ icon rail), brand, nav, count badges | ✅ | `Sidebar` (`collapsible="icon"`), `SidebarMenuBadge` |
| "New chat" action, profile popup menu (Settings, Golden agents, Connected trackers, Sign out) | 🟡 | `Button`, `DropdownMenu`, `Avatar`; `AppShell` needs slots for header action, footer/profile and badges |
| List · detail · right context pane, resizable | 🟡 | `ResizablePanelGroup` — new pattern `MasterDetailLayout` (incl. mobile "Back" via `Sheet`) |
| Right context pane with tabs (Story / Figma / Image / Code / Run), close, widen | 🟡 | `Tabs`, `ScrollArea`, `Sheet` — new pattern `SidePanel` |
| New task sheet (prompt, link, attach, Cancel/Start) | ✅ | `Dialog`/`Sheet`, `Field`, `Textarea`, `Input`, `Button` |

## 2. List (inbox)
| HTML element | Status | Built from |
|---|---|---|
| Date line, title, greeting box with AI avatar | ✅ | text, `Alert`/`Card`, `Avatar` |
| Inbox tabs with counts | ✅ | `Tabs` + `Badge` |
| Section header (name + hint) | ✅ | text |
| Inbox row: state icon, type label, title, meta, source line, trailing time, "new" dot | 🟡 | `Item` family (`ItemMedia`, `ItemContent`, `ItemActions`) — wrap as `InboxRow` |
| Determinate progress ring on running rows and header chip | ❌ | small `ProgressRing` (shadcn `Progress` is linear; `Spinner` is indeterminate) |
| Up/down reorder buttons | ✅ | `Button` (reorder logic is app code) |
| "All caught up" empty state | ✅ | `EmptyState` |
| Footer "Completed today · N — View all" | ✅ | text + `Button` |
| "Play" mode: step through everything one at a time (Previous / Next / Exit) | 🟡 | `ButtonGroup` + `Button` + `Badge` — new interaction pattern `PlayBar`; behaviour needs a one-paragraph spec |

## 3. Detail & HITL (human approval) cards
| HTML element | Status | Built from |
|---|---|---|
| Back link, eyebrow, title, meta with ticket-key link | 🟡 | `Breadcrumb`/`Button`; `PageHeader` has eyebrow, needs `back` and `meta` |
| Header chips (run progress, "Code") | 🟡 | `Badge`/`Button` + `ProgressRing` |
| Approval gate (approve / deny) — story confirm, plan approval | ✅ | `Confirmation` (AI Element) |
| Question card with one-tap replies | ✅ | `Questionnaire` / `Suggestions` |
| Escalation gate: Fix manually / Retry / Stop (3 actions) | 🟡 | extend `Confirmation` to N actions |
| Decision card frame: label · question · "Why I'm asking" · context chips | 🟡 | `Card` + `Item` — thin `DecisionCard` wrapper so every gate looks the same |
| Resolved / "Answer sent — Undo" / "Changes requested" banners | ✅ | `Alert` + `AlertAction` |
| Segmented tabs (Preview / Code / Diff / Tests / Accessibility) | ✅ | `Tabs` / `ToggleGroup` |
| Diff viewer: file header, +/− lines, line numbers, copy | ✅ | `CodeBlock` (`CodeBlockLine` added/removed, `lineNumbers`, header, copy button); optional `DiffView` wrapper taking a unified-diff string |
| Rendered preview of changed UI (PRD step 11) | ❌ | `PreviewFrame` (bordered iframe + viewport toggle) — not in shadcn |
| Check results (build, unit tests, a11y) | ✅ | `TestResults`, `Terminal` |
| Running card: current step, progress bar, Pause, "See every step" | ✅ | `Progress`, `Button` |
| Conversation thread (agent/user bubbles, avatar, author) | ✅ | `Message`, `MessageAvatar`, `MessageContent`, `Bubble`, `MessageScroller` |
| Composer (textarea, attach, add link, send, "↵ to send") | 🟡 | `InputGroup` (+ `InputGroupTextarea`, `InputGroupButton`) + `Attachment` — wrap as AI Element `PromptInput` |
| Field list (Type, Status, Assignee, Reporter, Sprint) | 🟡 | `DetailPage` does this at page level; extract `FieldList` for the side panel |
| Context chips (link-style with icon) | ✅ | `Badge` / `Button variant="outline"` |
| Inline code editor with gutter, line comment, quick fix, Save to branch | ❌ | `CodeEditor` — **not required by the PRD**; recommend deferring |

## 4. Run & audit panel
| HTML element | Status | Built from |
|---|---|---|
| Vertical run timeline: done / current / todo, time, expandable evidence | 🟡 | `Trace` collapsibles — wrap as `RunTimeline` (AI Element `Task`); `Plan` already covers the plain step list |
| Activity list (time + text) | 🟡 | `Item` list / `TraceLine` — trivial wrapper `ActivityList` |
| "Show full log" drill-down (monospace, scrollable) | ✅ | `Terminal` + `CodeBlock` |
| Tooltips, save confirmations | ✅ | `Tooltip`, `sonner` toast, `Alert` |

## 5. Icons
All icons the HTML uses exist in Lucide (Lock, CircleHelp, ShieldCheck, MessageCircle, Eye, CircleCheck, Ticket, User, Sparkles, Code, Paperclip, Frame/Figma, Image, ArrowUp/Down, ChevronLeft/Right, PanelLeft, ListChecks, Reply, Play). No icon gaps. (Draft 1 listed icon lists to extend; that no longer applies — screens import from `lucide-react` directly.)

## 6. What the PRD needs that the HTML does not show
| PRD requirement | Status | Built from |
|---|---|---|
| SSO login + Jira/ADO/repo connection check | ✅ | `FormPage`/`Card`, `Item` rows + `Badge` status |
| Story ID entry with source auto-detect | ✅ | `Field`, `InputGroup`, `Badge` |
| Fetched-story confirmation + "grounded on repo X"; failed retrieval never silent | ✅ | `DetailPage`/`Card`, `Badge`, `Alert`, `Confirmation` |
| Ranked Agentic Process matches (rationale, steps, HITL gates) + browse/search library | 🟡 | `RadioGroup` + `Card`/`Item`, `Command`/`InputGroup` search — wrap as `ProcessMatchCard` |
| Pause / Resume / Kill, node-failure state | ✅ | `Button`, `AlertDialog` (confirm kill); interaction rules need a short spec |
| Guardrail violation with reason, blocked vs flagged | ✅ | `Alert` |
| Model + version + knowledge-base sources on plan / run record | 🟡 | `Badge`; AI Element `Sources` and `Model Selector` recipes not yet wrapped |
| Refinement loop counter ("2 of 3") and retry counter (max 3) | ✅ | `Badge`, `QuestionnaireProgress` |
| Escalation: error logs + attempts | 🟡 | `Terminal` ✅ + AI Element `Stack Trace` (not wrapped) + 3-action `Confirmation` |
| PR handoff: link, summary, build/test results, process used, HITL decisions | ✅ | `Card`, `Item`, `Button`, `Table`, `TestResults` |
| Audit trail table: gate, wait time, decision, reason | ✅ | `Table` |
| AAE metrics (tokens, cost, retries, per step / per model, RAG scores) | 🟡 | `npx shadcn@latest add chart` (available in registry) + `MetricTile` wrapper on `Card` |
| Session durability (waiting hours ≠ logged out) | ✅ | UI: "waiting since" `Badge` — behaviour is backend |

## 7. Summary (original estimate, draft 2)
- ✅ Available: 28 · 🟡 Small owner tasks: 17 · ❌ Missing: 3.
- **Superseded by section 10:** the checked result is 50 of 50 rows complete.

## 8. Owner batches (all five built)
1. **Shell & layout — ✅ built (see `/patterns` → Shell & layout):** `AppShell` slots (badge, header action, footer, top-bar actions, full-height mode); `ProfileMenu`; `MasterDetailLayout`; `SidePanel`; `WorkspaceLayout` (sidebar + inbox + conversation + context panel, reference at `/patterns/workspace`); `PageHeader` back/meta.
2. **HITL gates — ✅ built (see `/patterns` → HITL gates):** `DecisionCard`; N-action `Confirmation`; `PlayBar`.
3. **Run & review — ✅ built (see `/patterns` → Run & review):** `RunTimeline`, `ActivityList`, `DiffView`, `PreviewFrame` (iframe of a preview URL), `ProgressRing`.
4. **Conversation — ✅ built (see `/patterns` → Conversation):** `PromptInput` (composer), `InboxRow`, `FieldList`.
5. **PRD extras — ✅ built (see `/patterns` → Workflow, AI elements, Data):** `ProcessMatchCard`, `Sources`, `StackTrace`, `ModelBadge` (the run-record display; model *choice* lives in PromptInput), `chart` installed + `MetricTile`.

## 9. Decisions needed before building screens
- **Is the Play mode in the draft?** It is in the HTML but not in the PRD.
- **Metrics screen:** in draft 1, or later?
- **Escalation gate:** same card as other gates, or its own layout?
- **`PreviewFrame`:** what does it embed for Alpha — a deployed preview URL?

## 10. Inventory re-run (checked, not estimated)

Run `npm run check:inventory`. It reads `design-system/inventory-map.json` (every row above, mapped to its component files and docs page) and reports each row as complete, partial or missing.

| | Before the re-run | After |
|---|---|---|
| ✅ Complete | 34 | **50** |
| 🟡 Partial | 12 | 0 |
| ❌ Missing | 3 | 0 |
| ⏸ Deferred | 1 | 0 |
| **Rows** | 50 | 50 |

**What the re-run found and what closed it**
- ❌ Missing (3): `SectionHeader`, `RunChip`, `RunCard` — built.
- 🟡 Partial (12): the context panel's **widen** button only called a handler (now really widens: `panelWide`); and 11 rows that were compositions with **no documented example** — now 10 recipe pages (new-run sheet, inbox top and bottom, context chips, story ID entry, story confirmation, process library search, guardrail alert, loop counters, PR handoff, audit trail).
- ⏸ Deferred (1): the inline `CodeEditor` was built too, so nothing is parked.

**Found while testing the new pages** (all fixed at the source, then re-scanned in light and dark): the command search box turned grey and its placeholder fell to 3.7:1 after form borders went to AA; and outline buttons inside a red alert inherited the red text (3.9–4.4:1 on the dark fill). Outline buttons now always set their own text colour.

## 11. PRD coverage with the current design system

Every PRD step now has its parts built and a documented example. See the screen proposal in `design-system/requests/alpha-mvp-screens.md`.

**Still open before the screens** (these are decisions, not missing components): the four open decisions in section 9, and a review of the draft pause / resume / kill rules on the Run controls page. Brand tokens are still the neutral defaults.
