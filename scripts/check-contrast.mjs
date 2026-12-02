// WCAG 2.2 AA contrast check for the design tokens in app/globals.css (light and dark).
// Run: npm run check:contrast   — exits 1 if any pair fails, so it can gate CI.
//   text pairs need 4.5:1, non-text (control borders, focus ring, icons on tints) need 3:1.
// Rendered-page checks (real text, icons, placeholders, field borders) are described in
// design-system/accessibility.md.
import { readFileSync } from "node:fs";

const css = readFileSync(new URL("../app/globals.css", import.meta.url), "utf8");

function block(selector) {
  const m = css.match(new RegExp(selector.replace(".", "\\.") + "\\s*\\{([\\s\\S]*?)\\n\\}"));
  return Object.fromEntries([...m[1].matchAll(/--([\w-]+):\s*([^;]+);/g)].map((x) => [x[1], x[2].trim()]));
}

function parse(v) {
  const m = v.match(/oklch\(\s*([\d.]+)\s+([\d.]+)\s+([\d.]+)(?:\s*\/\s*([\d.]+)(%?))?\s*\)/);
  return { L: +m[1], C: +m[2], h: +m[3], a: m[4] === undefined ? 1 : +m[4] / (m[5] ? 100 : 1) };
}

function toSrgb({ L, C, h }) {
  const a = C * Math.cos((h * Math.PI) / 180);
  const b = C * Math.sin((h * Math.PI) / 180);
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  const lin = [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
  return lin.map((c) => {
    c = Math.min(1, Math.max(0, c));
    return c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055;
  });
}

const lum = (rgb) => {
  const f = (c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  const [r, g, b] = rgb.map(f);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const x = lum(a);
  const y = lum(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
};

function check(mode, t) {
  const col = (name, over, alpha) => {
    const p = parse(t[name]);
    const rgb = toSrgb(p);
    const a = alpha ?? p.a;
    return a < 1 && over ? rgb.map((c, i) => a * c + (1 - a) * over[i]) : rgb;
  };
  const bg = col("background");
  const card = col("card");
  const pairs = [];
  const T = (name, fg, back, need = 4.5) => pairs.push([name, ratio(fg, back), need]);

  T("foreground / background", col("foreground"), bg);
  T("card-foreground / card", col("card-foreground"), card);
  T("popover-foreground / popover", col("popover-foreground"), col("popover"));
  for (const bgName of ["background", "card", "muted", "accent", "sidebar"]) T(`muted-foreground / ${bgName}`, col("muted-foreground"), col(bgName));
  T("muted-foreground / secondary (inactive send icon, 3:1)", col("muted-foreground"), col("secondary"), 3);
  T("primary-foreground / primary", col("primary-foreground"), col("primary"));
  T("secondary-foreground / secondary", col("secondary-foreground"), col("secondary"));
  T("accent-foreground / accent", col("accent-foreground"), col("accent"));
  T("sidebar-foreground / sidebar", col("sidebar-foreground"), col("sidebar"));
  T("sidebar-accent-foreground / sidebar-accent", col("sidebar-accent-foreground"), col("sidebar-accent"));
  T("primary (link text) / background", col("primary"), bg);
  for (const n of ["destructive", "success", "warning", "info"]) {
    const c = col(n);
    T(`${n} text / background`, c, bg);
    T(`${n} text / card`, c, card);
    T(`${n} text / ${n} 10% tint`, c, col(n, bg, 0.1));
    T(`${n} text / ${n} 15% tint`, c, col(n, bg, 0.15));
    T(`${n}-foreground / ${n}`, col(`${n}-foreground`), c);
  }
  for (let i = 1; i <= 5; i++) {
    T(`chart-${i} / background [3:1]`, col(`chart-${i}`), bg, 3);
    T(`chart-${i} / card [3:1]`, col(`chart-${i}`), card, 3);
  }
  T("input (control border) / background [3:1]", col("input", bg), bg, 3);
  T("input (control border) / card [3:1]", col("input", card), card, 3);
  T("ring (focus indicator) / background [3:1]", col("ring"), bg, 3);
  T("sidebar-ring / sidebar [3:1]", col("sidebar-ring"), col("sidebar"), 3);

  console.log(`\n${mode}`);
  let fails = 0;
  for (const [name, r, need] of pairs) {
    const ok = r >= need;
    if (!ok) fails++;
    console.log(`${ok ? "  ✓" : "  ✗"} ${r.toFixed(2).padStart(5)}:1  (need ${need})  ${name}`);
  }
  return fails;
}

const light = block(":root");
const dark = { ...light, ...block(".dark") };
const failures = check("LIGHT", light) + check("DARK", dark);
console.log(failures ? `\n${failures} pair(s) below WCAG AA` : "\nAll token pairs meet WCAG AA");
process.exit(failures ? 1 : 0);
