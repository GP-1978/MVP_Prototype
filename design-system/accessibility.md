# Accessibility standard: WCAG 2.2 AA

Every component and screen built on this system must meet WCAG 2.2 AA in **light and dark**.

## Contrast rules
| What | Needs | How the system meets it |
|---|---|---|
| Text (under 24px, or under 18.66px bold) | **4.5:1** | `foreground`, `muted-foreground`, status colours are tuned so every text token passes on every surface it is used on (background, card, muted, accent, sidebar, its own 10–15% tint). |
| Large text | 3:1 | Same tokens. |
| Placeholder text | 4.5:1 | Placeholders use `muted-foreground`. |
| Icons and graphics that carry meaning (icon-only buttons) | **3:1** | Icon colour is `foreground`/`muted-foreground`; never faded with opacity. |
| Form-control boundaries (input, textarea, input group, checkbox, switch) | **3:1** | The `--input` token is the control border: 3.6:1 light, 3.7:1 dark. |
| Focus indicator | **3:1** | The `--ring` token, 4.3:1 light, 4.2:1 dark. |
| Disabled controls | exempt | Disabled is the only state allowed to look faded. An *inactive* control (empty Send) is not disabled and still passes. |
| Decorative dividers | exempt | `--border` is for separators only, never for a control's boundary. |

## Rules for building
- **Never fade text with opacity** (`opacity-60`, `text-foreground/50`, `text-muted-foreground/70`). Use `text-muted-foreground`.
- **Never use `border-border` for a control boundary**: use `border-input`.
- **Status text on a tint** (`text-success` on `bg-success/10`) is safe; custom tints other than 10–15% are not, so check them.
- **Charts:** series use `--chart-1…5` (each 3:1 or better on the page, light and dark; checked by `npm run check:contrast`). Always provide the legend, the tooltip and the data as a table; never separate series by colour alone. Metric changes are an arrow plus words.
- **No colour-only meaning**: pair colour with an icon or text (the Diff view uses +/− signs, Plan uses icons).
- **Animation never changes colour or opacity of text or icons** (use a separate decorative dot, as the listening mic does).
- On a dark-mode token that holds light text on a coloured fill, use its `-foreground` token (`bg-destructive text-destructive-foreground`), not `text-white`.

## How to check
```bash
npm run check:contrast        # every token pair, light and dark; exits 1 on a failure
```
Rendered pages: run `scripts/contrast-scan.js` in the browser console on the running docs site. It opens each docs page in light and dark and checks every text node, placeholder, icon-only control and form-field border against the real rendered colours. It must report `0 failures`.

## Changes made in the AA pass
| Where | Before | After |
|---|---|---|
| `--muted-foreground` (light) | 4.34:1 on muted and hover surfaces | 5.1:1 |
| `--destructive`, `--success`, `--warning`, `--info` (light) | 3.6–4.3:1 as text on their own tints (badges, alerts) | 4.7–5.5:1 |
| `--input` (form-field border) | 1.26:1 light, 1.5:1 dark | 3.6:1 light, 3.7:1 dark |
| `--ring`, `--sidebar-ring` (focus) | 2.6:1 light | 4.3:1 |
| Trace (Plan, Run timeline, Terminal, Test results) | descriptions at 2.97:1, pending steps at 2.46:1 | full `muted-foreground` text, no opacity |
| Listening mic | icon pulsed in opacity (about 2.7:1 mid-pulse) | steady icon plus a pulsing dot |
| Invalid input (dark) | 2.4:1 border | solid destructive border |
| Destructive swatch (dark) | white on light red, 2.9:1 | new `destructive-foreground` token |
| "+" add button in the prompt bar | faint border | `border-input` |
