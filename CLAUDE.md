# Project rules — Design System Base

This repo is a **design-system base**. Products/prototypes are generated on top of it from a PRD. Read `design-system/manifest.md` first: it lists every component, token, AI element and pattern you may use. See also AGENTS.md and DESIGN.md.

Stack: Next.js App Router, TypeScript, **shadcn/ui (Base UI style) + AI Elements, Tailwind CSS v4, Lucide icons**. Material UI is not used.

## Always
- Build screens ONLY from `@/components/ui/*`, `@/components/ai-elements` and `@/components/patterns`.
- Start every screen from a pattern (ListPage, DetailPage, FormPage, AppShell...).
- Use ONLY token classes: `bg-primary`, `text-muted-foreground`, `border-border`, `rounded-lg`, Tailwind spacing scale.
- Icons: `lucide-react` only.
- Put screens in `app/<route>/page.tsx`.
- Every screen handles loading, empty, error and success states.
- Accessibility: labels on all inputs (`Field` + `FieldLabel`), visible focus, WCAG AA contrast. Works in light and dark.
- When given a PRD, use `/build-from-prd`.

## Never
- Never hard-code colours (#hex, rgb, oklch) or Tailwind palette classes (`bg-blue-500`), or arbitrary pixel values (`w-[437px]`).
- Never import Material UI / other UI libraries.
- Never create/modify anything in `components/ui`, `components/ai-elements`, `components/patterns`, `app/globals.css`, `design-system/` — ask the design-system owners.
- Never use real client or personal data; no data is provided yet, so use clearly fake placeholder content only when the PRD needs it.
- Never work directly on `main`.

## If something is missing
Stop and say: "This needs a new component/token — request it from #ds-owners." Do not build the screen around the gap.

## Skills
`/build-from-prd`, `/new-screen`, `/ds-check`, `/handoff` in `.claude/skills/`.
