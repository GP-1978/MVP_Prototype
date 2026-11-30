# Design System Base

A base for generating products from a PRD. Next.js (App Router) + TypeScript + **Material UI and Tailwind CSS sharing one token set**, Material + Lucide icons, light/dark theme.

- `theme/` — tokens (colours, typography, radius). Single source for both libraries.
- `components/ui/` — Material components (`mui.ts`), Tailwind components (`tailwind/`), icons (`icons.ts`).
- `components/patterns/` — AppShell, PageHeader, ListPage, DetailPage, FormPage, EmptyState, ErrorState, ThemeToggle.
- `design-system/manifest.md` — index of everything available (read by Claude before generating UI).
- `app/patterns` — live reference page.
- `.claude/skills/` — `/build-from-prd`, `/new-screen`, `/ds-check`, `/handoff`.

## Run
```bash
npm install
npm run dev
```
Open http://localhost:3000/patterns.

## Build something on top
Open Claude Code in this repo (`claude`) and run `/build-from-prd` with your PRD. Screens are created in `app/<route>/`.
