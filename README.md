# Design System Base

A base for generating products from a PRD. Next.js (App Router) + TypeScript + **shadcn/ui and AI Elements** on Tailwind CSS v4, Lucide icons, light/dark theme.

- `app/globals.css` — design tokens (the only theming source).
- `components/ui/` — shadcn/ui components and AI primitives (trace, message, code-block …).
- `components/ai-elements/` — Plan, Confirmation, Terminal, TestResults, Suggestions.
- `components/patterns/` — AppShell, PageHeader, ListPage, DetailPage, FormPage, EmptyState, ErrorState, ThemeToggle.
- `design-system/manifest.md` — index of everything available (read by Claude before generating UI).
- `app/patterns` — Storybook-style docs: grouped sidebar, one page per component.
- `lib/ui-tokens.ts` — type roles, spacing tiers, icon sizes.
- `.claude/skills/` — `/build-from-prd`, `/new-screen`, `/ds-check`, `/handoff`.

## Run
```bash
npm install
npm run dev
```
Open http://localhost:3000/patterns (docs; pick a component in the sidebar).

## Add a shadcn component (owners)
```bash
npx shadcn@latest add <component>
```

## Build something on top
Open Claude Code in this repo (`claude`) and run `/build-from-prd` with your PRD. Screens are created in `app/<route>/`.

## Alpha MVP screens

Run `npm run dev` and open `/` for the workspace (inbox, run views). Each screen is a task in `app/_features/<task>/`; see `design-system/requests/alpha-mvp-screen-plan.md` for tasks, tracks and working agreements. Sample data is fake and lives in `app/_sample/`.
