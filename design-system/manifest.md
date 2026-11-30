# Design system manifest

This is the index Claude reads before generating any UI from a PRD. Everything a screen may use is listed here.

## Libraries
| Need | Use | Import |
|---|---|---|
| Material components | MUI | `import { Button, TextField, ... } from "@/components/ui"` (list in `components/ui/mui.ts`) |
| Tailwind components | Tailwind | `import { tw } from "@/components/ui"` → `<tw.Button>`, `tw.Input`, `tw.Card`, `tw.Badge`, `tw.Alert`, `tw.Skeleton` (`components/ui/tailwind/index.tsx`) |
| Icons | Material + Lucide | `import { MuiAdd, LucidePlus, ... } from "@/components/ui"` (list in `components/ui/icons.ts`) |
| Page layouts | Patterns | `import { AppShell, ListPage, DetailPage, FormPage, PageHeader, EmptyState, ErrorState } from "@/components/patterns"` |
| Class merging | `cn()` | `import { cn } from "@/lib/cn"` |

Pick ONE style per screen: Material (MUI components + Material icons) **or** Tailwind (`tw.*` + Lucide + utility classes). Patterns are Material-based and can host either.

## Tokens (single source: `theme/palette.ts`, `typography.ts`, `components.ts`, `theme.ts`)
MUI publishes them as `--mui-*` CSS variables; `app/globals.css` maps them to Tailwind names. Same value in both worlds.

| Token | MUI (`sx`) | Tailwind class |
|---|---|---|
| Primary / on-primary | `primary.main` / `primary.contrastText` | `bg-primary` `text-primary-foreground` |
| Secondary | `secondary.main` | `bg-secondary` |
| Error | `error.main` | `bg-destructive` `text-destructive` |
| Success / warning / info | `success.main` … | `text-success` `text-warning` `text-info` |
| Page / surface | `background.default` / `background.paper` | `bg-background` / `bg-card` |
| Text / muted text | `text.primary` / `text.secondary` | `text-foreground` / `text-muted-foreground` |
| Border | `divider` | `border-border` |
| Radius | `borderRadius: 1` | `rounded-md` (`-sm`, `-lg`) |
| Spacing | `sx={{ p: 2 }}` (8px unit) | `p-4` (Tailwind scale) |
| Font | theme typography | `font-sans`, `font-mono` |

Light/dark: automatic (follows system) with a toggle in `AppShell` (`ThemeToggle`). Tokens flip in both libraries; never write dark-specific colours.

## Patterns → when to use
- `AppShell` — wraps every screen with navigation (pass `nav`).
- `PageHeader` — title, subtitle, primary actions.
- `ListPage` — collections (handles loading / empty / error).
- `DetailPage` — one record, label/value pairs.
- `FormPage` — create/edit/sign-in (handles submitting, error, success).
- `EmptyState`, `ErrorState` — standalone states.

## Reference
Run `npm run dev` → `/patterns` shows every token, icon, component and pattern.

## Not yet provided
Brand colours/fonts (placeholders in `theme/palette.ts`), product data, PRD. No mock-data folder or flows exist by design — screens are created from the PRD.
