# Alpha MVP — component & interaction inventory (draft 1)

> **Note (shadcn migration):** this inventory was written against Material UI. The foundation is now shadcn/ui + AI Elements, which already covers several items marked missing (Sidebar/collapsible shell, Resizable panes, Item rows, Trace for run timelines, Code Block, Message/Message Scroller/Prompt Input for Thread and Composer, Confirmation for HITL gates, Terminal/Test Results for logs and checks). Re-run the inventory against `design-system/manifest.md` before building screens.

Sources: `Alpha MVP Scenario - Overview.pdf` (PRD) and `AAVA-Unified-Inbox_New.html` (layout reference).
Read from the HTML markup and script; not yet checked against a rendered screenshot.

Legend: ✅ available now · 🟡 available, needs a small owner change (extra export / prop) · ❌ missing, owners must build first.

## 1. Layout & shell
| HTML element | Status | Notes |
|---|---|---|
| Collapsible left sidebar (228px ↔ 68px icon rail), brand, nav items with count / attention badge | ❌ | `AppShell` has a fixed drawer, no collapse, no counts/badges |
| "New chat" primary action at top of sidebar | 🟡 | Button ✅, needs a slot in the shell |
| Profile button + popup menu (Settings, Golden agents, Connected trackers, Sign out) | 🟡 | Menu, MenuItem, Avatar ✅ — compose inside new shell |
| 3–4 pane master-detail (list · detail · right context pane), mobile "Back" | ❌ | New pattern `MasterDetailLayout` |
| Right context pane with tabs (Story / Figma / Image / Code / Run), close, "widen" toggle | ❌ | New pattern `SidePanel` |
| Modal "New task" sheet (prompt, link, attach, Cancel/Start) | ✅ | Dialog + TextField + Button |

## 2. List (inbox)
| HTML element | Status | Notes |
|---|---|---|
| Date line, large title, greeting box with AI avatar | ✅ | Typography, Alert/Card, Avatar |
| Inbox tabs with counts (Needs you / Running / Up next …) | ✅ | Tabs + Chip for the count |
| Section header (name + hint) | ✅ | Typography; owners may wrap as `SectionHeader` |
| Inbox row: state icon, type label, title, meta, source line (ticket/chat), trailing time, "new" dot | ❌ | New pattern `InboxRow`; MUI `List/ListItemButton` are not exported from `ui` |
| Up/down reorder buttons on queued rows | 🟡 | IconButton ✅ — reorder interaction is app logic |
| "All caught up" empty state | ✅ | `EmptyState` |
| Footer "Completed today · N — View all" | ✅ | Typography + Button |
| "Play" mode: step through everything waiting on you, with Previous / Next / Exit bar | ❌ | New interaction + pattern `PlayBar` |

## 3. Detail & HITL cards
| HTML element | Status | Notes |
|---|---|---|
| Back link, eyebrow, title, meta with ticket-key link | 🟡 | `PageHeader` lacks eyebrow/back/meta; extend |
| Header chips (run progress ring, "Code" chip) | 🟡 | Chip + CircularProgress ✅; ring-inside-chip is a small variant |
| Decision card: label · question · "Why I'm asking" · context chips · one-tap reply chips / action buttons | ❌ | New pattern `DecisionCard` — this is every HITL gate in the PRD (story confirm, plan approval, code review, escalation) |
| Resolved / "Answer sent — Undo" / "Changes requested" banners | ✅ | Alert with action Button |
| Segmented tabs in card (Preview / Code / Diff / Tests / Accessibility) | ✅ | Tabs |
| Diff viewer (file header, +/− lines, line numbers) and read-only code block | ❌ | New component `CodeBlock` / `DiffViewer` |
| Inline code editor with line gutter, "Comment for AAVA", quick-fix, Save to branch | ❌ | `CodeEditor` — **not required by the PRD** for Alpha; recommend deferring |
| Rendered preview of the changed UI (PRD step 11) | ❌ | New component `PreviewFrame` (iframe / device frame) |
| Result checklist (✓ build / unit tests / a11y with result text) | ❌ | New component `CheckList` |
| Running card: current step, linear progress bar, Pause, "See every step" | 🟡 | Buttons ✅; `LinearProgress` not exported from `ui` |
| Conversation thread (agent/user bubbles, avatar, author) | ❌ | New pattern `Thread` / `MessageBubble` |
| Composer (textarea, attach, add link, send, "↵ to send") | ❌ | New pattern `Composer` — needed for the PRD's conversation-based refinement loop |
| Field list (Type, Status, Assignee, Reporter, Sprint) | 🟡 | `DetailPage` does this at page level; extract a `FieldList` |
| Context chips (link-style chips with icon + chevron) | ✅ | Chip (clickable) |

## 4. Run & audit panel
| HTML element | Status | Notes |
|---|---|---|
| Vertical run timeline: done / current / todo marks, time, expandable evidence bullets | ❌ | New pattern `RunTimeline` (PRD: live status per step) |
| Activity list (time + text) | ❌ | New component `ActivityList` |
| "Show full log" drill-down (monospace, scrollable, labelled log region) | ❌ | New component `LogViewer` (PRD: short summary with drill-down) |
| Tooltips on icon buttons | ✅ | Tooltip |
| Save/undo confirmations | ✅ | Snackbar / Alert |

## 5. Icons the HTML uses that are not in `components/ui/icons.ts`
Lock (access), Help-circle (question), Shield-check (approval), Chat bubble (reply/conversation), Eye (review), Check-circle (done), Ticket (tracker source), Person, Sparkle (AAVA avatar), Code `</>`, Paperclip (attach), Figma/frame, Image, Arrow up/down (reorder), Chevron left/right, Panel-collapse (sidebar toggle), List/tasks, Reply-arrow, Sidebar, Play. Needs both Material and Lucide equivalents added to the curated list.

## 6. Things the PRD needs that the HTML does not show at all
| PRD requirement | Status | Needed |
|---|---|---|
| SSO login + Jira/ADO/repo connection check | 🟡 | FormPage/Card + Chip status ✅; `ConnectionStatus` row recommended |
| Story ID entry with source auto-detect | ✅ | TextField + Chip |
| Fetched-story confirmation + "grounded on repo X" status; failed retrieval never silent | 🟡 | Card, Chip, Alert ✅ (compose) |
| Ranked Agentic Process matches with rationale, steps and HITL gates; browse/search library | ❌ | New pattern `ProcessMatchCard` (selectable card) + search TextField ✅ |
| Pause / Resume / Kill + node-failure state | 🟡 | Buttons, Dialog ✅ (confirm kill); needs a defined interaction |
| Guardrail violation shown with reason, blocked vs flagged | ✅ | Alert (warning/error) |
| Model + version + knowledge-base sources on run record and plan | ✅ | Chip / Typography |
| Refinement loop counter ("2 of 3") and retry counter (max 3) | ✅ | Chip / Alert |
| Escalation gate: error logs + attempts, Fix manually / Retry / Stop | ❌ | `DecisionCard` + `LogViewer` |
| PR handoff: PR link, summary, build/test results, process used, HITL decisions | 🟡 | DetailPage, Table ✅ + `CheckList` |
| Audit trail table: gate, wait time, decision, reason | ✅ | Table |
| AAE metrics: tokens, cost, retries, per step / per model; RAG scores | ❌ | `MetricTile` + chart component (no chart library in the system yet) |
| Session durability (waiting for hours ≠ logged out) | n/a | Backend behaviour; UI needs a "waiting since" indicator → Chip ✅ |

## 7. Summary
- ✅ Available now: ~14 elements (Dialog sheet, Tabs, banners, chips, tables, menus, empty state, guardrail alerts, audit table …).
- 🟡 Small owner changes: ~9 (export `List`, `LinearProgress`; extend `AppShell`, `PageHeader`; extract `FieldList`; icon additions).
- ❌ New components / patterns: 16 — `MasterDetailLayout`, `SidePanel`, collapsible `AppShell` rail, `InboxRow`, `DecisionCard`, `DiffViewer`/`CodeBlock`, `CheckList`, `PreviewFrame`, `Thread`, `Composer`, `RunTimeline`, `ActivityList`, `LogViewer`, `PlayBar`, `ProcessMatchCard`, `MetricTile` (+ charts). `CodeEditor` flagged as optional.
