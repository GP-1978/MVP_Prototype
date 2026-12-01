---
name: build-from-prd
description: Turn a PRD into screens using only this design system (shadcn/ui, AI Elements, patterns, Lucide icons). Use when the user pastes or points to a PRD or asks to build a product/flow from requirements.
---

1. Read `CLAUDE.md` and `design-system/manifest.md`. Do not start before reading both.
2. Read the PRD (and any layout reference). List the flows and screens it implies and the user actions on each. Show the list and get a quick confirmation if anything is ambiguous.
3. Produce a component/interaction inventory: what the design system already has, and what is missing. Flag the missing ones to the user BEFORE building any screen; do not build around gaps.
4. For each screen choose a pattern (ListPage, DetailPage, FormPage, AppShell...).
5. Create `app/<route>/page.tsx` for each screen using only `@/components/ui/*`, `@/components/ai-elements`, `@/components/patterns`, Lucide icons and token classes. Wrap in `AppShell` with a `nav` covering the new routes.
6. Implement loading, empty, error and success states; verify light and dark.
7. If a component, token or icon is missing, do not invent it — list it as a request for the design-system owners.
8. Run `/ds-check`, then give the local URLs.
