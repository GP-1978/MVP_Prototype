---
name: ds-check
description: Check screens against the design system rules in CLAUDE.md and list violations.
---

Review the changed files. Report, as a checklist: hard-coded colours (#hex, rgb, oklch) or Tailwind palette classes (e.g. `bg-blue-500`), arbitrary pixel values (`w-[437px]`), imports of Material UI or any UI library other than `@/components/ui`, `@/components/ai-elements`, `@/components/patterns` and `lucide-react`, screens not started from a pattern, missing loading/empty/error/success states, inputs without a `FieldLabel`/label or visible focus, dark-mode-specific colour overrides (`dark:bg-...` in screens), components used that are not listed in `design-system/manifest.md`. Fix what you can and list what needs a design-system owner.
