---
name: Screen task
about: One screen or flow from the Alpha MVP screen plan
labels: screen-task
---

**Task id / screen**

**Route**

**Owned folder:** `app/_features/<task>/`

**States to show:** loading · empty · error · success · (screen-specific)

**Components to use** (from `design-system/manifest.md`)

**Depends on**

**Size**

**Done checklist:** see the pull request template.

**Claude prompt**
```
Build task <id> from design-system/requests/alpha-mvp-screen-plan.md and
alpha-mvp-screens.md. Read CLAUDE.md and design-system/manifest.md first. Work only in
app/_features/<folder>/. Use /build-from-prd rules. If a component is missing, stop and list it.
```
