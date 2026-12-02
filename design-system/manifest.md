# Design system manifest

The index Claude reads before generating any UI from a PRD. Everything a screen may use is listed here.

Foundation: **shadcn/ui** (Base UI style, Tailwind CSS v4) + **AI Elements** (https://ui.shadcn.com/docs/ai-elements) + **Lucide** icons. Material UI has been removed.

## Where things live
| Need | Import from | Notes |
|---|---|---|
| shadcn components | `@/components/ui/<name>` | accordion, alert, alert-dialog, avatar, badge, breadcrumb, button, button-group, card, checkbox, collapsible, command, dialog, dropdown-menu, empty, field, hover-card, input, input-group, item, kbd, label, popover, progress, radio-group, resizable, scroll-area, select, separator, sheet, sidebar, skeleton, sonner (toast), spinner, switch, table, tabs, textarea, toggle, toggle-group, tooltip |
| Custom UI atom | `@/components/ui/progress-ring` | `ProgressRing` (determinate circular progress) |
| AI primitives (shadcn) | `@/components/ui/<name>` | trace, message, message-scroller, bubble, marker, attachment, code-block, questionnaire |
| AI Elements (patterns) | `@/components/ai-elements` | `Plan`, `Confirmation` (any number of actions), `Terminal`, `TestResults`, `Suggestions`, `RunTimeline`, `DiffView` |
| Page patterns | `@/components/patterns` | `AppShell`, `PageHeader`, `ListPage`, `DetailPage`, `FormPage`, `EmptyState`, `ErrorState`, `ThemeToggle`, `DecisionCard`, `PlayBar`, `ProfileMenu`, `SidePanel`, `MasterDetailLayout`, `WorkspaceLayout`, `ActivityList`, `PreviewFrame` |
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
- `Plan` / `Confirmation` / `Terminal` / `TestResults` / `Suggestions` — agent run steps, human approval gates, build/CI logs, test results, one-click replies.

## Reference
`npm run dev` → `/patterns` shows every token, component, AI element and pattern.

## Not yet provided
Brand colours/fonts (default neutral theme), product data, PRD content. No mock-data folder or flows by design.
