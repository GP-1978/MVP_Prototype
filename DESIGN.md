# DESIGN.md

Principles for the design-system base (shadcn/ui + AI Elements + Tailwind).

- **Principles:** clear, calm, consistent. One primary action per screen.
- **Tone of voice:** plain, friendly, active voice; errors say what happened and what to do next.
- **Density:** comfortable; follow shadcn default sizing.
- **Grid & spacing:** Tailwind spacing scale; content max width ~1200px; forms max `max-w-xl`.
- **Tokens:** `app/globals.css` is the only source (`:root` / `.dark`). Default is the neutral shadcn theme — to be re-branded later by changing token values only.
- **Accessibility:** WCAG 2.2 AA in both themes (text 4.5:1, icons and control borders 3:1, focus 3:1); see `design-system/accessibility.md`.
- **Light & dark:** follows system, toggle in the top bar; no per-mode overrides in screens.
- **Icons:** Lucide only, two sizes: 16px default, 14px compact (xs controls and captions).
- **Hierarchy & spacing:** type roles and the three spacing tiers (tight / default / roomy) live in `lib/ui-tokens.ts`; related components share a role.
- **AI surfaces:** agent work is shown with AI Elements (Plan, Terminal, TestResults, Confirmation) so every agent step has the same shape.
- **Patterns:** see `design-system/manifest.md` for when to use each.
- **Reference:** `/patterns` (Storybook-style docs, one page per component).
