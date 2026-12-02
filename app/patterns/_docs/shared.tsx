"use client";

import { useState, type ReactNode } from "react";
import { LinkIcon } from "lucide-react";
import { toast } from "sonner";
import { DecisionCard, EmptyState, MasterDetailLayout, PageHeader, SidePanel, InboxRow } from "@/components/patterns";
import { Item, ItemContent, ItemDescription, ItemGroup, ItemTitle } from "@/components/ui/item";
import { CodeBlock, CodeBlockContent, CodeBlockHeader, CodeBlockLine, CodeBlockTitle } from "@/components/ui/code-block";
import { Plan, PromptInput, Terminal, TestResults } from "@/components/ai-elements";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

// Reference-only sample rows (this page documents the design system; it is not product data).
export const sample = [
  { id: "1", name: "Sample item one", type: "Type A", status: "Active" },
  { id: "2", name: "Sample item two", type: "Type B", status: "Draft" },
];
export type Row = (typeof sample)[number];
export const columns = [
  { header: "Name", render: (r: Row) => r.name },
  { header: "Type", render: (r: Row) => r.type },
  { header: "Status", render: (r: Row) => <Badge variant="secondary">{r.status}</Badge> },
];

// Sample unified diff with two hunks (hidden lines between them) and word-level changes.
export const sampleDiff = [
  "@@ -1,6 +1,7 @@ export function total",
  " import { round } from \"./math\";",
  " ",
  " export function total(items: number[]) {",
  "-  const sum = items.length;",
  "+  const sum = items.reduce((a, b) => a + b, 0);",
  "+  if (sum < 0) return 0;",
  "   return round(sum);",
  " }",
  "@@ -20,5 +21,5 @@ export function format",
  " export function format(value: number) {",
  "-  return `$${value}`;",
  "+  return `$${value.toFixed(2)}`;",
  " }",
  " ",
  " export default total;",
].join("\n");

// Reference demo: a queue whose rows can be moved up/down.
export function QueueDemo() {
  const [items, setItems] = useState(["Toast notification spacing", "Tooltip on truncated labels", "Breadcrumb overflow menu"]);
  const move = (i: number, d: number) =>
    setItems((all) => {
      const next = [...all];
      [next[i], next[i + d]] = [next[i + d], next[i]];
      return next;
    });
  return (
    <ItemGroup>
      {items.map((t, i) => (
        <InboxRow
          key={t}
          status="queued"
          position={i + 1}
          title={t}
          meta="Waiting for a free slot"
          source="PAY-14xx · Jira"
          onMoveUp={() => move(i, -1)}
          onMoveDown={() => move(i, 1)}
          first={i === 0}
          last={i === items.length - 1}
        />
      ))}
    </ItemGroup>
  );
}

export const demoModels = [
  { id: "sonnet", label: "Claude Sonnet", description: "Fast, balanced" },
  { id: "opus", label: "Claude Opus", description: "Most capable" },
  { id: "gpt", label: "GPT", description: "OpenAI" },
  { id: "gemini", label: "Gemini", description: "Google" },
];

export function PromptInputDemo() {
  const [sent, setSent] = useState<string>();
  const [submitting, setSubmitting] = useState(false);
  const [connectors, setConnectors] = useState([
    { id: "jira", label: "Jira", connected: true },
    { id: "ado", label: "Azure DevOps", connected: false },
    { id: "github", label: "GitHub", connected: true },
  ]);
  return (
    <div className="flex flex-col gap-2">
      <PromptInput
        placeholder="Reply to AAVA, or pick a suggested reply above…"
        label="Reply to AAVA"
        note="Your message answers AAVA's question."
        models={demoModels}
        menuItems={[{ id: "figma", label: "Add a Figma link", icon: <LinkIcon />, onSelect: () => toast("Add a Figma link") }]}
        connectors={connectors}
        onConnectorChange={(id, connected) => setConnectors((all) => all.map((c) => (c.id === id ? { ...c, connected } : c)))}
        onManageConnectors={() => toast("Manage connectors")}
        voice
        submitting={submitting}
        onStop={() => setSubmitting(false)}
        onSubmit={(m) => {
          setSent(`${m.text || "(no text)"}${m.files.length ? ` + ${m.files.length} file(s)` : ""} · model: ${m.model}`);
          setSubmitting(true);
          setTimeout(() => setSubmitting(false), 3000);
        }}
      />
      {sent && <p className="text-xs text-muted-foreground">Sent: {sent} (the send button becomes Stop for 3 seconds)</p>}
    </div>
  );
}

// Labelled variation block used by the component sections below.
export function Variant({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex min-w-0 flex-col gap-2">
      <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{label}</p>
      {children}
    </div>
  );
}

// Rows = variations, columns = sizes.
export function VariantGrid({ heading, columns, rows }: { heading: string; columns: string[]; rows: { label: string; cells: ReactNode[] }[] }) {
  return (
    <Variant label={heading}>
      <div className="overflow-x-auto rounded-lg border">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b bg-muted/50 text-left text-muted-foreground">
              <th className="px-4 py-2 font-medium">Variation</th>
              {columns.map((c) => (
                <th key={c} className="px-4 py-2 font-medium">{c}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.label} className="border-b last:border-0">
                <th className="px-4 py-3 text-left font-medium">{r.label}</th>
                {r.cells.map((cell, i) => (
                  <td key={i} className="px-4 py-3">{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Variant>
  );
}


export const swatches = [
  ["primary", "bg-primary text-primary-foreground"],
  ["secondary", "bg-secondary text-secondary-foreground"],
  ["muted", "bg-muted text-muted-foreground"],
  ["accent", "bg-accent text-accent-foreground"],
  ["destructive", "bg-destructive text-destructive-foreground"],
  ["success", "bg-success text-success-foreground"],
  ["warning", "bg-warning text-warning-foreground"],
  ["info", "bg-info text-info-foreground"],
];

// Reference demo of every HITL gate in the Alpha MVP scenario (sample content only).
export function HitlGates() {
  const [plan, setPlan] = useState<string>();
  return (
    <div className="flex flex-col gap-8">

      <DecisionCard
        label="Story confirmation"
        question="Is this the right story?"
        why="I fetched it from the tracker. Confirm before I continue."
        waitingSince="waiting 3 min"
        actions={[
          { label: "Change story ID", variant: "outline", onClick: () => toast("Change story ID") },
          { label: "Confirm", onClick: () => toast("Confirmed") },
        ]}
      >
        <Badge variant="secondary">Grounded on repo: sample-repo</Badge>
      </DecisionCard>

      <DecisionCard
        label="Plan approval"
        question="Approve the implementation plan?"
        why="No code is written until you approve."
        waitingSince="waiting 25 min"
        resolved={plan ? { title: `Plan ${plan}`, note: "The agent continues from here.", onUndo: () => setPlan(undefined) } : undefined}
        actions={[
          { label: "Reject", variant: "outline", onClick: () => setPlan("rejected") },
          { label: "Edit", variant: "outline", onClick: () => setPlan("sent back for edits") },
          { label: "Approve", onClick: () => setPlan("approved") },
        ]}
      >
        <Plan
          title="Implementation plan"
          steps={[
            { title: "Analyse the story", status: "done" },
            { title: "Design notes", status: "done" },
            { title: "Implementation plan", status: "done" },
            { title: "Write code", status: "pending" },
          ]}
        />
      </DecisionCard>

      <DecisionCard
        label="Code review"
        question="Ready for your review"
        why="Build passed on the first attempt; 1 test needs a look."
        actions={[
          { label: "Stop", variant: "outline", onClick: () => toast("Stopped") },
          { label: "Request changes", variant: "outline", onClick: () => toast("Changes requested") },
          { label: "Approve", onClick: () => toast("Approved") },
        ]}
      >
        <CodeBlock size="sm">
          <CodeBlockHeader>
            <CodeBlockTitle>src/example.ts · +2 −1</CodeBlockTitle>
          </CodeBlockHeader>
          <CodeBlockContent lineNumbers>
            <CodeBlockLine>{"function total(items) {"}</CodeBlockLine>
            <CodeBlockLine variant="removed">{"  return items.length;"}</CodeBlockLine>
            <CodeBlockLine variant="added">{"  const sum = items.reduce((a, b) => a + b, 0);"}</CodeBlockLine>
            <CodeBlockLine variant="added">{"  return sum;"}</CodeBlockLine>
            <CodeBlockLine>{"}"}</CodeBlockLine>
          </CodeBlockContent>
        </CodeBlock>
        <TestResults
          tests={[
            { name: "adds items", passed: true },
            { name: "handles an empty list", passed: false, failure: "Expected 0, received NaN" },
          ]}
        />
      </DecisionCard>

      <DecisionCard
        label="Escalation"
        question="Build failed after 3 attempts"
        why="I reached the retry limit, so it is your call."
        actions={[
          { label: "Stop", variant: "outline", onClick: () => toast("Stopped") },
          { label: "Fix manually", variant: "outline", onClick: () => toast("Fix manually") },
          { label: "Retry", onClick: () => toast("Retrying") },
        ]}
      >
        <Terminal title="Build exited with code 1 (attempt 3 of 3)" status="error" defaultOpen output={"error: cannot find module 'x'\n  at src/example.ts:1"} />
      </DecisionCard>

      <DecisionCard
        label="AAVA is asking"
        question="Should I create 4 tasks, one per package?"
        why="Splitting by package keeps each pull request reviewable."
        replies={["Yes, create 4", "Use one task", "Let me adjust"]}
        onReply={(r) => toast(r)}
      />
    </div>
  );
}

// Reference demo of MasterDetailLayout + SidePanel + PageHeader back/meta (sample content only).
export const demoItems = ["First item", "Second item", "Third item"];
export function ShellDemo() {
  const [selected, setSelected] = useState<number>();
  const [panelOpen, setPanelOpen] = useState(false);
  const [wide, setWide] = useState(false);
  return (
    <div className="flex h-112 flex-col overflow-hidden rounded-lg border">
      <div className="flex items-center justify-end gap-2 border-b px-3 py-2">
        <Button variant="outline" size="sm" onClick={() => setPanelOpen((o) => !o)}>
          {panelOpen ? "Hide context panel" : "Show context panel"}
        </Button>
      </div>
      <MasterDetailLayout
        panelWide={wide}
        showDetail={selected !== undefined}
        panelOpen={panelOpen}
        onPanelOpenChange={setPanelOpen}
        list={
          <ItemGroup className="p-2">
            {demoItems.map((t, i) => (
              <Item key={t} variant={selected === i ? "muted" : "default"} size="sm" render={<button type="button" onClick={() => setSelected(i)} />}>
                <ItemContent>
                  <ItemTitle>{t}</ItemTitle>
                  <ItemDescription>Short description</ItemDescription>
                </ItemContent>
              </Item>
            ))}
          </ItemGroup>
        }
        detail={
          <div className="p-4">
            {selected === undefined ? (
              <EmptyState title="Select an item" description="Pick something from the list." />
            ) : (
              <PageHeader
                back={{ label: "Back", onClick: () => setSelected(undefined) }}
                eyebrow="Item"
                title={demoItems[selected]}
                meta={<><Button variant="link" size="sm" className="h-auto p-0" onClick={() => setPanelOpen(true)}>KEY-123</Button> · Tracker</>}
              />
            )}
          </div>
        }
        panel={
          <SidePanel
            eyebrow="Context"
            title="Details"
            meta="Right-hand pane"
            wide={wide}
            onToggleWide={() => setWide((w) => !w)}
            onClose={() => setPanelOpen(false)}
            tabs={[
              { value: "story", label: "Story", content: <p className="text-sm text-muted-foreground">Ticket details go here.</p> },
              { value: "code", label: "Code", content: <p className="text-sm text-muted-foreground">Changed files go here.</p> },
              { value: "run", label: "Run", content: <p className="text-sm text-muted-foreground">Run steps go here.</p> },
            ]}
          />
        }
      />
    </div>
  );
}
