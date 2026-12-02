# Design system manifest

The index Claude reads before generating any UI from a PRD. Everything a screen may use is listed here.

Foundation: **shadcn/ui** (Base UI style, Tailwind CSS v4) + **AI Elements** (https://ui.shadcn.com/docs/ai-elements) + **Lucide** icons. Material UI has been removed.

## Where things live
| Need | Import from | Notes |
|---|---|---|
| shadcn components | `@/components/ui/<name>` | accordion, alert, alert-dialog, avatar, badge, breadcrumb, button, button-group, card, checkbox, collapsible, command, dialog, dropdown-menu, empty, field, hover-card, input, input-group, item, kbd, label, popover, progress, radio-group, resizable, scroll-area, select, separator, sheet, sidebar, skeleton, sonner (toast), spinner, switch, table, tabs, textarea, toggle, toggle-group, tooltip |
| Custom UI atom | `@/components/ui/progress-ring` | `ProgressRing` (determinate circular progress) |
| Charts | `@/components/ui/chart` | `ChartContainer`, `ChartTooltip(Content)`, `ChartLegend(Content)` with Recharts primitives; series colours are the `--chart-1…5` tokens (each ≥3:1) |
| AI primitives (shadcn) | `@/components/ui/<name>` | trace, message, message-scroller, bubble, marker, attachment, code-block, questionnaire |
| AI Elements (patterns) | `@/components/ai-elements` | `Plan`, `Confirmation` (any number of actions), `Terminal`, `TestResults`, `Suggestions`, `RunTimeline`, `DiffView`, `PromptInput`, `Sources`, `StackTrace`, `ModelBadge`, `Thread`, `CodeEditor` |
| Page patterns | `@/components/patterns` | `AppShell`, `PageHeader`, `ListPage`, `DetailPage`, `FormPage`, `EmptyState`, `ErrorState`, `ThemeToggle`, `DecisionCard`, `PlayBar`, `ProfileMenu`, `SidePanel`, `MasterDetailLayout`, `WorkspaceLayout`, `ActivityList`, `PreviewFrame`, `InboxRow`, `FieldList`, `ProcessMatchCard`, `ProcessMatchList`, `MetricTile`, `RunControls`, `ConnectionStatus`, `AuthLayout`, `SectionHeader`, `RunChip`, `RunCard` |
| Icons | `lucide-react` (via screens: `import { XIcon } from "lucide-react"`) | one icon library only |
| Class merging | `@/lib/utils` → `cn()` | |

Adding or changing anything in `components/ui`, `components/ai-elements`, `components/patterns`, `app/globals.css` is an owner task. Add new shadcn components with `npx shadcn@latest add <name>`.

## AI Elements not yet wrapped (recipes exist; build from the primitives)
Chain of Thought, Chat, Checkpoint, Context, File Tree, Inline Citation, Message, Model Selector, Prompt Input, Queue, Reasoning, Sources, Stack Trace, Subagent, Task, Tool. Each is a composition of the primitives above — see `https://ui.shadcn.com/docs/ai-elements/base/<name>`. Ask the owners to add the wrapper to `components/ai-elements` before using it in a screen.

## Tokens (single source: `app/globals.css`, `:root` and `.dark`)
| Token | Tailwind class |
|---|---|
| Page / surface | `bg-background` `text-foreground` / `bg-card` |
| Primary / on-primary | `bg-primary` `text-primary-foreground` |
| Secondary, muted, accent | `bg-secondary` `bg-muted` `bg-accent` |
| Muted text | `text-muted-foreground` |
| Destructive | `bg-destructive` `text-destructive` |
| Success / warning / info | `bg-success` `bg-warning` `bg-info` (+ `-foreground`) |
| Border / input / focus ring | `border-border` `border-input` `ring-ring` |
| Radius | `rounded-md` `rounded-lg` `rounded-xl` (from `--radius`) |
| Font | `font-sans` `font-mono` (Geist) |
| Sidebar | `bg-sidebar` `text-sidebar-foreground` … |

To re-theme later, change the values in `app/globals.css` — all components follow. Light/dark: automatic (system) with a toggle in `AppShell`; never write dark-specific colours in screens.

## Patterns → when to use
- `AppShell` — wraps every screen (collapsible sidebar + top bar); pass `nav` (items can carry a `badge` pill or a muted `count`, and work as links or in-page buttons via `onClick`/`active`), `appMark`, `topBar={false}` (collapse button and theme toggle move into the sidebar brand row), `headerAction` (e.g. New chat), `footer` (e.g. `ProfileMenu`), `topBarActions`; set `padded={false}` for full-height layouts.
- `WorkspaceLayout` — the four-shell product frame, structure only (pass any content into each slot): **1. collapsible sidebar** (`shell`: `appName`, `appMark`, `sidebarContent` or `nav`, `headerAction`, `footer`) | **2. inbox/list** (`list`) | **3. conversation/detail** (`detail`) | **4. collapsible context panel** (`panel`, e.g. `SidePanel`). Responsive: ≥768px all four cells side by side (the three panels are resizable; the context cell collapses via `panelOpen`); <768px one cell at a time — inbox, conversation (`showDetail`) or the context cell full-screen — and the sidebar is off-canvas with a slim top bar. The context cell is never a drawer. Live reference with empty shells: `/patterns/workspace`.
- `MasterDetailLayout` — list | detail | optional context pane, resizable on desktop; one pane at a time on small screens (drive with `showDetail`); the context pane is always a cell (full-screen on phones), never a sheet. Use inside `<AppShell padded={false}>`.
- `SidePanel` — the collapsible context pane: header (eyebrow, title, meta, close, widen) plus `children`, or `tabs` across the top. Pass it as `MasterDetailLayout`'s `panel`.
- `ProfileMenu` — avatar + name with a menu (Settings, Sign out …) for AppShell's `footer`.
- `PageHeader` — title, subtitle, eyebrow, `meta` line (e.g. ticket key · source), `back` link, actions.
- `ListPage` — collections (loading / empty / error built in).
- `DetailPage` — one record, label/value pairs.
- `FormPage` — create/edit/sign-in; use `Field` + `FieldLabel` + `Input` inside.
- `EmptyState`, `ErrorState` — standalone states.
- `DecisionCard` — frame for EVERY human-in-the-loop gate (story confirmation, plan approval, code review, escalation, questions): label, question, "why I'm asking", waiting time, review content, decision buttons or one-tap replies, and an answered banner with Undo.
- `PlayBar` — step through everything waiting on you, one item at a time (Previous / Next / Exit).
- `RunTimeline` — every step of a run with time, note and expandable evidence (run panel, audit view); `Plan` is the compact summary.
- `ActivityList` — newest-first log lines (time + text) with an optional footer action such as "Open the full log".
- `DiffView` — a code change from a unified-diff string, like the VS Code diff editor. Two layouts with a toggle in the header: **side by side** (horizontal, original left / modified right, filler cells for missing lines) and **inline** (vertical, removed lines above added). Line numbers, +/− signs, word-level highlights, "N unchanged lines hidden" bars between hunks, previous/next change with counter, A/M/D status badge, copy. Props: `mode` / `defaultMode` (`split` | `inline`; defaults to inline on phones), `originalLabel`, `modifiedLabel`. No syntax colouring.
- `PreviewFrame` — rendered UI of a change in a framed iframe (`src` URL) with desktop/tablet/phone switch and "open in new tab"; empty state when no `src`.
- `ProgressRing` — determinate circular progress (`value` 0–100, `size` sm 16px · md 24px · lg 32px) for chips, rows and headers.
- `InboxRow` — one row of the inbox/list panel. `status` (access, question, approval, reply, review, running, queued, done) picks the icon and type label so every row of a kind looks the same; plus title, meta, source line (ticket/chat), trailing time, new dot, selected state, running ring (`progress`), queue `position` and move up/down. Put rows in an `ItemGroup`.
- `FieldList` — label/value pairs (`stacked` for narrow panels, `inline` for wider). `DetailPage` uses it.
- `PromptInput` — the message composer, laid out like Claude: text field on top; below it ONE **+** button on the left (menu: Add files or photos, your own `menuItems`, and a **Connectors** submenu with a connected checklist — new add-ons stack under the +), and **model selector** + **mic** + **send** on the right. Hover any icon for an explainer tooltip. All extras optional (`allowAttachments`, `menuItems`, `connectors`, `models`, `voice`). Enter sends, Shift+Enter new line. Button states: *send* is inactive when empty (muted, does nothing; the bar stays enabled), active with text/files (filled), becomes **Stop** while `submitting`, and disabled only with the whole bar (`disabled`). *Mic* is idle / listening (red, pulsing) / disabled when unsupported. `voice` uses the browser speech engine (`hooks/use-speech-to-text.ts`) or accepts controlled state.
- `ProcessMatchCard` / `ProcessMatchList` — one ranked agentic-process match: name, rationale, steps with approval gates marked, tags, "Best match"; the list is a radio group (arrow keys move and select).
- `MetricTile` — one number with label, unit, hint and a change shown as arrow + words (loading and empty states). Charts: see Chart in the docs; always offer the data as a table.
- `Sources` — knowledge-base sources used (collapsible), with an explicit retrieval-failed state. `StackTrace` — failed step with frames, first own-code frame highlighted. `ModelBadge` — model and version used (the run record and PR summary).
- `RunControls` — platform controls for a run: Pause / Resume / Retry step / Add info / Kill run, by status (running, paused, failed, waiting, completed, killed). Kill always asks first and says what is kept; a failed step shows the error in plain language with the next step. The per-status rules are the spec in its docs page.
- `ConnectionStatus` — Jira / Azure DevOps / GitHub / CI rows with a state (connected, needs reconnecting, error, not connected) shown as icon and words, and the action to fix it.
- `AuthLayout` — a centred card with no sidebar for sign-in and connecting tools (example: `/patterns/auth`).
- `Thread` — the conversation with the agent: agent turns with avatar, the person's turns on the right, working indicator, empty state, jump-to-latest; follows the newest message.
- `SectionHeader` — the heading over a group of rows, with a hint and an action. `RunChip` — the header pill for run progress (ring) or opening a panel; filled while its panel is open. `RunCard` — what a running or queued item shows: current step, progress bar (indeterminate without a percent), controls and "See every step".
- `CodeEditor` — edit a changed file in the review panel: line numbers, a comment for the agent on a line, a problem banner with quick fix, Discard and Save to branch with an unsaved marker. Plain text, no syntax colours.
- **Recipes** (docs group): ready-made compositions of the parts above for the PRD's screens — new-run sheet, inbox top and bottom, context chips, story ID entry, story confirmation (gate 1), process library search, guardrail alert, loop counters, PR handoff, audit trail. Copy them rather than rebuilding.
- The context panel can be made wider: `MasterDetailLayout` / `WorkspaceLayout` take `panelWide`, and `SidePanel` takes `wide` and `onToggleWide`.
- `Plan` / `Confirmation` / `Terminal` / `TestResults` / `Suggestions` — agent run steps, human approval gates, build/CI logs, test results, one-click replies.

## Visual standards (apply to every component and screen; live examples at `/patterns/spacing` and `/patterns/icons`)
- **Icons:** Lucide only. **16px (`size-4`) everywhere**, including `sm` buttons, toggles, menu items, row leading icons, tabs, alerts. **14px (`size-3.5`) only** inside `xs` controls and `text-xs` captions (badges, source lines, copy buttons). 24px and 32px are for rings and illustrations, never inside a control; in a row use `ProgressRing size="sm"` so it matches the other icons.
- **Type roles** (`lib/ui-tokens.ts` → `text`): pageTitle, sectionTitle, groupTitle, itemTitle, body, meta, caption, eyebrow. Related components use the same role.
- **Spacing tiers** (`space`): tight `gap-2 p-3`, default `gap-4 p-4`, roomy `gap-6 p-6`. Nothing in between.

## Accessibility (WCAG 2.2 AA, light and dark)
Text 4.5:1, icons and control borders 3:1, focus ring 3:1. Tokens are tuned so every pair passes; `npm run check:contrast` verifies them and `scripts/contrast-scan.js` verifies the rendered pages. Never fade text or icons with opacity; use `border-input` (not `border-border`) for control boundaries. Details and the full rule list: `design-system/accessibility.md`.

## Docs site
`npm run dev` → `/patterns` is a Storybook-style site: grouped sidebar (Foundations, Components, AI elements, Layout, Pages & states, Workflow), **one component = one navigation entry = one page** (`/patterns/<slug>`), each with its variations, sizes and states. To document a component: add an entry in `app/patterns/_docs/nav.ts`, write its demo in a `_docs` module, and map the slug in `app/patterns/_docs/pages.tsx`. `/patterns/workspace` is the full-screen four-cell shell.

## Not yet provided
Brand colours/fonts (default neutral theme), product data, PRD content. No mock-data folder or flows by design.
