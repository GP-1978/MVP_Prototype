# Project rules — Design System Base

This repo is a **design-system base**. Products/prototypes are generated on top of it from a PRD. Read `design-system/manifest.md` first: it lists every library, token, icon and pattern you may use. See also AGENTS.md and DESIGN.md.

Stack: Next.js App Router, TypeScript, **Material UI and Tailwind CSS (both, sharing one token set)**, Material + Lucide icons.

## Always
- Build screens ONLY from `@/components/ui` (MUI, `tw.*`, icons) and `@/components/patterns`.
- Start every screen from a pattern (ListPage, DetailPage, FormPage, AppShell...).
- Use ONLY tokens: MUI theme keys in `sx` (`primary.main`, `text.secondary`, spacing units) or Tailwind token classes (`bg-primary`, `text-muted-foreground`, `border-border`, `rounded-md`).
- Pick one style per screen: Material components + Material icons, or `tw.*` + Lucide icons.
- Put screens in `app/<route>/page.tsx`.
- Every screen handles loading, empty, error and success states.
- Accessibility: labels on all inputs, visible focus, WCAG AA contrast. Works in light and dark.
- When given a PRD, use `/build-from-prd`.

## Never
- Never hard-code colours (#hex, rgb) or Tailwind palette classes (`bg-blue-500`), or pixel values.
- Never import from `@mui/*` or `lucide-react` directly in screens; go through `@/components/ui`.
- Never create/modify components in `components/ui`, `components/patterns`, `theme/`, `app/globals.css`, `design-system/` — ask the design-system owners.
- Never use real client or personal data; no data is provided yet, so use clearly fake placeholder content only when the PRD needs it.
- Never work directly on `main`.

## If something is missing
Stop and say: "This needs a new component/token — request it from #ds-owners."

## Skills
`/build-from-prd`, `/new-screen`, `/ds-check`, `/handoff` in `.claude/skills/`.
