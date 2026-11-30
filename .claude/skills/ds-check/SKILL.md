---
name: ds-check
description: Check screens against the design system rules in CLAUDE.md and list violations.
---

Review the changed files. Report, as a checklist: hard-coded colours or pixels, Tailwind palette classes (e.g. `bg-blue-500`), direct `@mui/*` or `lucide-react` imports in screens, components not from `@/components/ui` or `@/components/patterns`, mixing Material and Tailwind styles on one screen, missing loading/empty/error/success states, missing input labels or focus, dark-mode-specific colour overrides. Fix what you can and list what needs a design-system owner.
