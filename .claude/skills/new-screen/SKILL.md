---
name: new-screen
description: Create a new screen from the design-system patterns. Use when someone wants to build a single new screen or page.
---

1. Read `design-system/manifest.md`.
2. Ask: route/screen name, which pattern (List, Detail, Form), what the user does on it.
3. Create `app/<route>/page.tsx` starting from that pattern, wrapped in `AppShell`.
4. Use only `@/components/ui/*`, `@/components/ai-elements`, `@/components/patterns`, Lucide icons and token classes.
5. Add loading, empty, error and success states; check light and dark.
6. Run /ds-check, then give the local URL (http://localhost:3000/<route>).
