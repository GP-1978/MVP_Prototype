// Checks the Alpha MVP inventory against the repo.  Run: npm run check:inventory
// Reads design-system/inventory-map.json. For each row:
//   MISSING   a listed component file does not exist
//   PARTIAL   components exist but a docs page is missing (not in nav.ts or pages.tsx), or the row has a `partial` note
//   COMPLETE  every component file and docs page exists
//   DEFERRED  out of scope on purpose (reported, not counted as a gap)
// Exits 1 if any row is MISSING or PARTIAL.
import { existsSync, readFileSync } from "node:fs";

const root = new URL("../", import.meta.url);
const map = JSON.parse(readFileSync(new URL("design-system/inventory-map.json", root), "utf8"));
const nav = readFileSync(new URL("app/patterns/_docs/nav.ts", root), "utf8");
const pages = readFileSync(new URL("app/patterns/_docs/pages.tsx", root), "utf8");

const navSlugs = new Set([...nav.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]));
const pageSlugs = new Set([...pages.matchAll(/^\s*"?([\w-]+)"?:\s*\(\)\s*=>/gm)].map((m) => m[1]));

const results = map.rows.map((r) => {
  const missingFiles = r.components.filter((f) => !existsSync(new URL(f, root)));
  const missingDocs = r.docs.filter((s) => !navSlugs.has(s) || !pageSlugs.has(s));
  let status;
  let why = "";
  if (r.deferred) {
    status = "DEFERRED";
    why = r.deferred;
  } else if (missingFiles.length) {
    status = "MISSING";
    why = `no component: ${missingFiles.join(", ")}`;
  } else if (missingDocs.length || r.partial) {
    status = "PARTIAL";
    why = [r.partial, missingDocs.length ? `no docs page: ${missingDocs.join(", ")}` : ""].filter(Boolean).join("; ");
  } else {
    status = "COMPLETE";
  }
  return { ...r, status, why };
});

const icon = { COMPLETE: "✅", PARTIAL: "🟡", MISSING: "❌", DEFERRED: "⏸ " };
let section = "";
for (const r of results) {
  if (r.section !== section) {
    section = r.section;
    console.log(`\n${section}`);
  }
  console.log(`  ${icon[r.status]} ${r.id.padEnd(5)} ${r.item}${r.why ? `\n        → ${r.why}` : ""}`);
}

const count = (s) => results.filter((r) => r.status === s).length;
console.log(
  `\n${results.length} rows:  ✅ ${count("COMPLETE")} complete   🟡 ${count("PARTIAL")} partial   ❌ ${count("MISSING")} missing   ⏸  ${count("DEFERRED")} deferred`,
);
process.exit(count("PARTIAL") + count("MISSING") ? 1 : 0);
