# Design system manifest

The index Claude reads before generating any UI from a PRD. Everything a screen may use is listed here.

Foundation: **shadcn/ui** (Base UI style, Tailwind CSS v4) + **AI Elements** (https://ui.shadcn.com/docs/ai-elements) + **Lucide** icons. Material UI has been removed.

## Where things live
| Need | Import from | Notes |
|---|---|---|
| shadcn components | `@/components/ui/<name>` | accordion, alert, alert-dialog, avatar, badge, breadcrumb, button, button-group, card, checkbox, collapsible, command, dialog, dropdown-menu, empty, field, hover-card, input, input-group, item, kbd, label, popover, progress, radio-group, resizable, scroll-area, select, separator, sheet, sidebar, skeleton, sonner (toast), spinner, switch, table, tabs, textarea, toggle, toggle-group, tooltip |
| AI primitives (shadcn) | `@/components/ui/<name>` | trace, message, message-scroller, bubble, marker, attachment, code-block, questionnaire |
| AI Elements (patterns) | `@/components/ai-elements` | `Plan`, `Confirmation` (any number of actions), `Terminal`, `TestResults`, `Suggestions` |
| Page patterns | `@/components/patterns` | `AppShell`, `PageHeader`, `ListPage`, `DetailPage`, `FormPage`, `EmptyState`, `ErrorState`, `ThemeToggle`, `DecisionCard`, `PlayBar` |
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
- `AppShell` — wraps every screen (collapsible sidebar + top bar); pass `nav`.
- `PageHeader` — title, subtitle, eyebrow, actions.
- `ListPage` — collections (loading / empty / error built in).
- `DetailPage` — one record, label/value pairs.
- `FormPage` — create/edit/sign-in; use `Field` + `FieldLabel` + `Input` inside.
- `EmptyState`, `ErrorState` — standalone states.
- `DecisionCard` — frame for EVERY human-in-the-loop gate (story confirmation, plan approval, code review, escalation, questions): label, question, "why I'm asking", waiting time, review content, decision buttons or one-tap replies, and an answered banner with Undo.
- `PlayBar` — step through everything waiting on you, one item at a time (Previous / Next / Exit).
- `Plan` / `Confirmation` / `Terminal` / `TestResults` / `Suggestions` — agent run steps, human approval gates, build/CI logs, test results, one-click replies.

## Reference
`npm run dev` → `/patterns` shows every token, component, AI element and pattern.

## Not yet provided
Brand colours/fonts (default neutral theme), product data, PRD content. No mock-data folder or flows by design.
