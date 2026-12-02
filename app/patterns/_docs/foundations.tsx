"use client";

import { InboxIcon, PlusIcon, SearchIcon, SettingsIcon, ShieldCheckIcon, SparklesIcon, Trash2Icon, TicketIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProgressRing } from "@/components/ui/progress-ring";
import { icon, space, text } from "@/lib/ui-tokens";
import { cn } from "@/lib/utils";
import { Variant, swatches } from "./shared";

export function TokensDoc() {
  return (
    <div className="flex flex-col gap-8">
      <Variant label="Colours (change the values in app/globals.css, light and dark)">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {swatches.map(([name, cls]) => (
            <div key={name} className={`rounded-md p-4 text-sm font-semibold ${cls}`}>
              {name}
            </div>
          ))}
        </div>
      </Variant>
      <Variant label="Radius (from --radius)">
        <div className="flex flex-wrap gap-4">
          {(["rounded-sm", "rounded-md", "rounded-lg", "rounded-xl", "rounded-full"] as const).map((r) => (
            <div key={r} className={cn("flex size-16 items-center justify-center border bg-muted text-xs text-muted-foreground", r)}>
              {r.replace("rounded-", "")}
            </div>
          ))}
        </div>
      </Variant>
      <Variant label="Font">
        <p className="font-sans">Geist Sans — the quick brown fox jumps over the lazy dog</p>
        <p className="font-mono text-sm">Geist Mono — const total = items.length;</p>
      </Variant>
    </div>
  );
}

export function IconsDoc() {
  const samples = [PlusIcon, SearchIcon, SettingsIcon, Trash2Icon, InboxIcon, ShieldCheckIcon, SparklesIcon, TicketIcon];
  return (
    <div className="flex flex-col gap-8">
      <p className="text-sm text-muted-foreground">
        Icons are Lucide only. There are exactly two sizes. Use <code>{icon.default}</code> unless the control or text is extra-small.
      </p>
      <Variant label="Default · 16px · size-4 — buttons, menu items, row leading icons, tabs, alerts, trace lines">
        <div className="flex flex-wrap items-center gap-6">
          {samples.map((I, i) => (
            <I key={i} className={icon.default} />
          ))}
          <Button>
            <PlusIcon /> New chat
          </Button>
          <Button size="icon-sm" variant="outline" aria-label="Add">
            <PlusIcon />
          </Button>
        </div>
      </Variant>
      <Variant label="Compact · 14px · size-3.5 — only in xs controls and text-xs captions (badges, source lines, copy buttons)">
        <div className="flex flex-wrap items-center gap-6">
          {samples.map((I, i) => (
            <I key={i} className={icon.compact} />
          ))}
          <Button size="xs">
            <PlusIcon /> Add
          </Button>
          <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
            <TicketIcon className={icon.compact} /> PAY-1423 · Jira
          </span>
        </div>
      </Variant>
      <Variant label="Rings and illustrations · 24px and 32px — never inside a control. In rows use the ring's sm size so it matches the other row icons">
        <div className="flex flex-wrap items-center gap-6">
          <ProgressRing value={60} size="sm" label="Small ring, 16px (matches icons)" />
          <ProgressRing value={60} size="md" label="Medium ring, 24px" />
          <ProgressRing value={60} size="lg" label="Large ring, 32px" />
        </div>
      </Variant>
    </div>
  );
}

const roles: [keyof typeof text, string, string][] = [
  ["pageTitle", "Page title", "One per page"],
  ["sectionTitle", "Section title", "Panel or section heading"],
  ["groupTitle", "Group title", "Small group such as “Activity”"],
  ["itemTitle", "Item title", "Row or card item"],
  ["body", "Body text", "Normal text"],
  ["meta", "Meta text", "Under a title"],
  ["caption", "Caption", "Smallest supporting text"],
  ["eyebrow", "Eyebrow label", "Above a title, or a variation label"],
];

export function SpacingDoc() {
  return (
    <div className="flex flex-col gap-8">
      <p className="text-sm text-muted-foreground">
        Related components share a role, so they read as the same level of importance. Use these tiers and roles; do not invent in-between values. They live in <code>lib/ui-tokens.ts</code>.
      </p>

      <Variant label="Type roles — the same role everywhere it applies">
        <div className="overflow-x-auto rounded-lg border">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-muted/50 text-left text-muted-foreground">
                <th className="px-4 py-2 font-medium">Role</th>
                <th className="px-4 py-2 font-medium">Looks like</th>
                <th className="px-4 py-2 font-medium">Used for</th>
              </tr>
            </thead>
            <tbody>
              {roles.map(([key, name, use]) => (
                <tr key={key} className="border-b last:border-0">
                  <th className="px-4 py-3 text-left font-medium">{name}</th>
                  <td className="px-4 py-3">
                    <span className={text[key]}>The quick brown fox</span>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">{use}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Variant>

      <Variant label="Spacing tiers (4px grid) — gap and padding come in three steps">
        <div className="grid gap-4 md:grid-cols-3">
          {(
            [
              ["Tight", space.tight, "Toolbars, chips, compact controls"],
              ["Default", space.default, "Inside cards, rows and panels"],
              ["Roomy", space.roomy, "Page sections and doc panels"],
            ] as const
          ).map(([name, t, use]) => (
            <div key={name} className="flex flex-col gap-2">
              <p className="text-sm font-medium">
                {name} <span className="font-normal text-muted-foreground">· {t.gap} · {t.pad}</span>
              </p>
              <div className={cn("flex flex-col rounded-lg border bg-muted/40", t.gap, t.pad)}>
                <div className="rounded-md border bg-card p-2 text-xs">Item</div>
                <div className="rounded-md border bg-card p-2 text-xs">Item</div>
              </div>
              <p className="text-xs text-muted-foreground">{use}</p>
            </div>
          ))}
        </div>
      </Variant>

      <Variant label="Icon sizes — see Icons">
        <div className="overflow-x-auto rounded-lg border">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-muted/50 text-left text-muted-foreground">
                <th className="px-4 py-2 font-medium">Size</th>
                <th className="px-4 py-2 font-medium">Class</th>
                <th className="px-4 py-2 font-medium">Where</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b">
                <th className="px-4 py-3 text-left font-medium">Default 16px</th>
                <td className="px-4 py-3 font-mono text-xs">size-4</td>
                <td className="px-4 py-3 text-muted-foreground">Buttons (including sm), menu items, row leading icons, tabs, alerts, trace lines, ring “sm”</td>
              </tr>
              <tr>
                <th className="px-4 py-3 text-left font-medium">Compact 14px</th>
                <td className="px-4 py-3 font-mono text-xs">size-3.5</td>
                <td className="px-4 py-3 text-muted-foreground">Only xs controls, badges and text-xs captions</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Variant>
    </div>
  );
}
