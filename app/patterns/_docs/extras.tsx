"use client";

import { useState } from "react";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { toast } from "sonner";
import { ModelBadge, Sources, StackTrace } from "@/components/ai-elements";
import { MetricTile, ProcessMatchCard, ProcessMatchList } from "@/components/patterns";
import { type ChartConfig, ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Variant } from "./shared";

export function ProcessMatchCardDoc() {
  const [picked, setPicked] = useState("ui");
  return (
    <div className="flex flex-col gap-8">
      <p className="text-sm text-muted-foreground">
        Props: <code>name</code>, <code>rationale</code>, <code>steps</code> (name, <code>hitl</code>), <code>tags</code>, <code>rank</code>, <code>best</code>, <code>selected</code>, <code>onSelect</code>. Wrap several in <code>ProcessMatchList</code> (a radio group: one selected).
      </p>
      <Variant label="Ranked matches — pick one (arrow keys move and select; approval gates are marked)">
        <ProcessMatchList label="Matching processes for this story">
          <ProcessMatchCard
            rank={1}
            best
            selected={picked === "ui"}
            onSelect={() => setPicked("ui")}
            name="UI Component Builder"
            rationale="Matches the story type (UI change), the React tech stack and the small size."
            tags={["React", "Story", "Small"]}
            steps={[
              { name: "Story analysis" },
              { name: "Plan", hitl: true },
              { name: "Code" },
              { name: "Build and tests" },
              { name: "Code review", hitl: true },
              { name: "Open PR" },
            ]}
          />
          <ProcessMatchCard
            rank={2}
            selected={picked === "dep"}
            onSelect={() => setPicked("dep")}
            name="Dependency Upgrade"
            rationale="The story mentions a library change, but it is not labelled as a dependency task."
            tags={["Java", ".NET"]}
            steps={[{ name: "Scan usages" }, { name: "Propose change", hitl: true }, { name: "Rewrite imports" }, { name: "Run tests" }]}
          />
        </ProcessMatchList>
      </Variant>
      <Variant label="Nothing selected, no approval gates">
        <ProcessMatchList label="Matching processes">
          <ProcessMatchCard name="Investigate" rationale="A question, not a code change." steps={[{ name: "Collect data" }, { name: "Analyse" }, { name: "Summarise" }]} onSelect={() => toast("Selected")} />
        </ProcessMatchList>
      </Variant>
    </div>
  );
}

export function SourcesDoc() {
  return (
    <div className="flex flex-col gap-8">
      <p className="text-sm text-muted-foreground">
        Props: <code>sources</code> (title, kind, href), <code>status</code> (<code>ok | error</code>), <code>error</code>, <code>defaultOpen</code>. A failed retrieval is always shown.
      </p>
      <Variant label="Sources used (open)">
        <Sources
          defaultOpen
          sources={[
            { title: "Coding standards", kind: "Knowledge base", href: "#" },
            { title: "Architecture notes", kind: "Knowledge base", href: "#" },
            { title: "src/cart/EmptyCart.tsx", kind: "Repo file" },
          ]}
        />
      </Variant>
      <Variant label="Retrieval failed">
        <Sources sources={[]} status="error" error="The repository connector timed out." />
      </Variant>
      <Variant label="No sources">
        <Sources sources={[]} />
      </Variant>
    </div>
  );
}

export function StackTraceDoc() {
  return (
    <div className="flex flex-col gap-8">
      <p className="text-sm text-muted-foreground">
        Props: <code>error</code>, <code>message</code>, <code>frames</code> (fn, file, line, column, internal), <code>defaultOpen</code>. The first frame in your own code is highlighted.
      </p>
      <Variant label="Build error (open)">
        <StackTrace
          error="BuildError"
          message="Cannot find module 'x'"
          frames={[
            { fn: "resolveImport", file: "node_modules/bundler/resolve.js", line: 88, column: 12, internal: true },
            { fn: "EmptyCart", file: "src/cart/EmptyCart.tsx", line: 4, column: 21 },
            { fn: "renderPage", file: "src/app/page.tsx", line: 17, column: 5 },
          ]}
        />
      </Variant>
      <Variant label="Collapsed">
        <StackTrace defaultOpen={false} error="TypeError" message="Cannot read properties of undefined" frames={[{ fn: "total", file: "src/cart/total.ts", line: 9, column: 3 }]} />
      </Variant>
    </div>
  );
}

export function ModelBadgeDoc() {
  return (
    <div className="flex flex-col gap-8">
      <p className="text-sm text-muted-foreground">
        Props: <code>name</code>, <code>version</code>, <code>provider</code>. Shows which model a step or run used. To choose a model, use the model menu in Prompt input.
      </p>
      <Variant label="With version">
        <div className="flex flex-wrap gap-2">
          <ModelBadge name="Claude Sonnet" version="5.5" provider="Anthropic" />
          <ModelBadge name="GPT" version="4.1" provider="OpenAI" />
          <ModelBadge name="Gemini" version="2.5 Pro" provider="Google" />
        </div>
      </Variant>
      <Variant label="Name only">
        <ModelBadge name="Custom model" />
      </Variant>
    </div>
  );
}

export function MetricTileDoc() {
  return (
    <div className="flex flex-col gap-8">
      <p className="text-sm text-muted-foreground">
        Props: <code>label</code>, <code>value</code>, <code>unit</code>, <code>hint</code>, <code>delta</code> (value, direction, <code>good</code>), <code>loading</code>. The change is an arrow plus words, never colour alone.
      </p>
      <Variant label="Run metrics">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <MetricTile label="Story-to-PR time" value="42" unit="min" delta={{ value: "18%", direction: "down", good: true }} hint="vs last 5 runs" />
          <MetricTile label="Cost per run" value="$1.84" delta={{ value: "6%", direction: "up", good: false }} hint="vs last 5 runs" />
          <MetricTile label="First-pass build and tests" value="78" unit="%" delta={{ value: "", direction: "flat" }} />
          <MetricTile label="Tokens" value="128,400" hint="input and output" />
        </div>
      </Variant>
      <Variant label="Loading and empty">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <MetricTile label="Story-to-PR time" loading />
          <MetricTile label="Cost per run" />
        </div>
      </Variant>
    </div>
  );
}

const tokenData = [
  { step: "Analysis", input: 18200, output: 2400 },
  { step: "Design", input: 12100, output: 3100 },
  { step: "Plan", input: 15400, output: 4200 },
  { step: "Code", input: 46000, output: 12800 },
  { step: "Tests", input: 21000, output: 6100 },
];
const tokenConfig = {
  input: { label: "Input tokens", color: "var(--chart-1)" },
  output: { label: "Output tokens", color: "var(--chart-4)" },
} satisfies ChartConfig;

export function ChartDoc() {
  return (
    <div className="flex flex-col gap-8">
      <p className="text-sm text-muted-foreground">
        Charts use shadcn&apos;s <code>ChartContainer</code> with Recharts primitives. Series take the <code>--chart-1…5</code> tokens, each at least 3:1 on the page in light and dark. Never rely on colour alone: keep the legend, the tooltip and a data table.
      </p>
      <Variant label="Bar chart — tokens per step (hover a bar for values)">
        <ChartContainer config={tokenConfig} className="h-64 w-full">
          <BarChart accessibilityLayer data={tokenData}>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="step" tickLine={false} axisLine={false} />
            <YAxis tickLine={false} axisLine={false} width={48} />
            <ChartTooltip content={<ChartTooltipContent />} />
            <ChartLegend content={<ChartLegendContent />} />
            <Bar dataKey="input" fill="var(--color-input)" radius={4} />
            <Bar dataKey="output" fill="var(--color-output)" radius={4} />
          </BarChart>
        </ChartContainer>
      </Variant>
      <Variant label="The same data as a table (always offer this)">
        <div className="rounded-lg border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Step</TableHead>
                <TableHead className="text-right">Input tokens</TableHead>
                <TableHead className="text-right">Output tokens</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {tokenData.map((r) => (
                <TableRow key={r.step}>
                  <TableCell>{r.step}</TableCell>
                  <TableCell className="text-right">{r.input.toLocaleString()}</TableCell>
                  <TableCell className="text-right">{r.output.toLocaleString()}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Variant>
    </div>
  );
}
