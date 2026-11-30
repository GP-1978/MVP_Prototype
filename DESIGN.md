# DESIGN.md

Principles for the design-system base (Material UI + Tailwind, one shared token set).

- **Principles:** clear, calm, consistent. One primary action per screen.
- **Tone of voice:** plain, friendly, active voice; errors say what happened and what to do next.
- **Density:** comfortable; small-size inputs by default (set in theme).
- **Grid & spacing:** 8px unit; content max width 1200px; forms max 560px.
- **Tokens:** `theme/` is the only source. Material reads it directly; Tailwind reads the same CSS variables via `app/globals.css`. Brand values in `theme/palette.ts` are placeholders until brand inputs arrive.
- **Light & dark:** follows system, toggle in the top bar; no per-mode overrides in screens.
- **Icons:** Material icons with Material components; Lucide with Tailwind components.
- **Patterns:** see `design-system/manifest.md` for when to use each.
- **Reference:** `/patterns`.
