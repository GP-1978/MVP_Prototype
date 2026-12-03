# Project rules — Design System Base

This repo is a **design-system base**. Products/prototypes are generated on top of it from a PRD. Read `design-system/manifest.md` first: it lists every component, token, AI element and pattern you may use. See also AGENTS.md and DESIGN.md.

Stack: Next.js App Router, TypeScript, **shadcn/ui (Base UI style) + AI Elements, Tailwind CSS v4, Lucide icons**. Material UI is not used.

## Source of truth
- "The PRD" = `docs/source-of-truth/alpha-mvp-prd.pdf`. "The HTML" / "the wireframe" = `docs/source-of-truth/aava-unified-inbox-wireframe.html`. Always read these files; never rely on memory. They are git-ignored: if they are missing, ask the user to upload them before starting. See `docs/source-of-truth/README.md`.
- Taking over? Read `docs/HANDOFF.md` first.

## Always
- Build screens ONLY from `@/components/ui/*`, `@/components/ai-elements` and `@/components/patterns`.
- Start every screen from a pattern (ListPage, DetailPage, FormPage, AppShell...).
- Use ONLY token classes: `bg-primary`, `text-muted-foreground`, `border-border`, `rounded-lg`, Tailwind spacing scale.
- Icons: `lucide-react` only. 16px by default; 14px only inside xs controls and text-xs captions. Never size icons by hand to be bigger.
- Use the shared type roles and spacing tiers in `lib/ui-tokens.ts`; related components use the same role.
- Put screens in `app/<route>/page.tsx`.
- Every screen handles loading, empty, error and success states.
- Accessibility: labels on all inputs (`Field` + `FieldLabel`), visible focus, **WCAG 2.2 AA contrast in light and dark** (rules and checks in `design-system/accessibility.md`). Run `npm run check:contrast` after changing any colour token.
- When given a PRD, use `/build-from-prd`.

## Never
- Never fade text or icons with opacity (`opacity-50`, `text-muted-foreground/70`) and never use `border-border` as a form control's boundary (use `border-input`): both break AA contrast.
- Never hard-code colours (#hex, rgb, oklch) or Tailwind palette classes (`bg-blue-500`), or arbitrary pixel values (`w-[437px]`).
- Never import Material UI / other UI libraries.
- Never create/modify anything in `components/ui`, `components/ai-elements`, `components/patterns`, `app/globals.css`, `design-system/` — ask the design-system owners.
- Never use real client or personal data; no data is provided yet, so use clearly fake placeholder content only when the PRD needs it.
- Never work directly on `main`.

## Alpha MVP app (screens)
- Screens live in `app/_features/<task>/`; one folder = one task = one owner. Plan: `design-system/requests/alpha-mvp-screen-plan.md`.
- Route files in `app/(workspace)` and `app/(auth)` are thin; the run's status picks the view in `app/_features/frame/RunView.tsx`. Replace only your task's placeholder.
- Data comes only from `app/_sample/api.ts` (`getRun`, `listRuns`, `listConnections`); all content is fake. Need a new field or scenario? Ask the frame owner.
- Branch `screen/<task-id>-<name>`, one task per PR, use the PR template.

## If something is missing
Stop and say: "This needs a new component/token — request it from #ds-owners." Do not build the screen around the gap.

## Skills
`/build-from-prd`, `/new-screen`, `/ds-check`, `/handoff` in `.claude/skills/`.
