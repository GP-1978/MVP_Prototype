"use client";

import { useState, type ReactNode } from "react";
import { InboxIcon, PlusIcon, SearchIcon, SettingsIcon, Trash2Icon, ShieldCheckIcon } from "lucide-react";
import { toast } from "sonner";
import {
  AppShell,
  DecisionCard,
  DetailPage,
  EmptyState,
  ErrorState,
  FormPage,
  ListPage,
  MasterDetailLayout,
  PageHeader,
  PlayBar,
  ProfileMenu,
  SidePanel,
} from "@/components/patterns";
import { Item, ItemContent, ItemDescription, ItemGroup, ItemTitle } from "@/components/ui/item";
import { CodeBlock, CodeBlockContent, CodeBlockHeader, CodeBlockLine, CodeBlockTitle } from "@/components/ui/code-block";
import { Confirmation, DiffView, Plan, RunTimeline, Suggestions, Terminal, TestResults } from "@/components/ai-elements";
import { ActivityList, PreviewFrame } from "@/components/patterns";
import { ProgressRing } from "@/components/ui/progress-ring";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// Reference-only sample rows (this page documents the design system; it is not product data).
const sample = [
  { id: "1", name: "Sample item one", type: "Type A", status: "Active" },
  { id: "2", name: "Sample item two", type: "Type B", status: "Draft" },
];
type Row = (typeof sample)[number];
const columns = [
  { header: "Name", render: (r: Row) => r.name },
  { header: "Type", render: (r: Row) => r.type },
  { header: "Status", render: (r: Row) => <Badge variant="secondary">{r.status}</Badge> },
];

// Sample unified diff with two hunks (hidden lines between them) and word-level changes.
const sampleDiff = [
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

// Labelled variation block used by the component sections below.
function Variant({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex min-w-0 flex-col gap-2">
      <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{label}</p>
      {children}
    </div>
  );
}

// Rows = variations, columns = sizes.
function VariantGrid({ heading, columns, rows }: { heading: string; columns: string[]; rows: { label: string; cells: ReactNode[] }[] }) {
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

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="mb-10">
      <h2 className="mb-3 text-xl font-semibold">{title}</h2>
      <div className="rounded-lg border bg-card p-6 text-card-foreground">{children}</div>
    </section>
  );
}

const swatches = [
  ["primary", "bg-primary text-primary-foreground"],
  ["secondary", "bg-secondary text-secondary-foreground"],
  ["muted", "bg-muted text-muted-foreground"],
  ["accent", "bg-accent text-accent-foreground"],
  ["destructive", "bg-destructive text-white"],
  ["success", "bg-success text-success-foreground"],
  ["warning", "bg-warning text-warning-foreground"],
  ["info", "bg-info text-info-foreground"],
];

// Reference demo of every HITL gate in the Alpha MVP scenario (sample content only).
function HitlGates() {
  const [plan, setPlan] = useState<string>();
  const [pos, setPos] = useState(1);
  const total = 4;
  return (
    <div className="flex flex-col gap-8">
      <PlayBar position={pos} total={total} onPrevious={() => setPos((p) => p - 1)} onNext={() => setPos((p) => p + 1)} onExit={() => setPos(1)} />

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
const demoItems = ["First item", "Second item", "Third item"];
function ShellDemo() {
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

export default function PatternsPage() {
  return (
    <AppShell
      nav={[{ label: "Design system", href: "/patterns", badge: 3 }]}
      headerAction={<Button variant="outline" size="sm"><PlusIcon /> <span className="group-data-[collapsible=icon]:hidden">New chat</span></Button>}
      footer={<ProfileMenu name="Your Name" items={[{ label: "Settings", onSelect: () => toast("Settings") }, { label: "Sign out", onSelect: () => toast("Signed out"), separated: true }]} />}
    >
      <PageHeader
        title="Design system"
        subtitle="shadcn/ui + AI Elements. Tokens, components, AI patterns and page patterns. Toggle light/dark in the top bar."
      />

      <Section id="tokens" title="Tokens">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {swatches.map(([name, cls]) => (
            <div key={name} className={`rounded-md p-4 text-sm font-semibold ${cls}`}>
              {name}
            </div>
          ))}
        </div>
        <div className="mt-6 flex flex-col gap-1">
          <p className="text-3xl font-semibold">Heading 1</p>
          <p className="text-2xl font-semibold">Heading 2</p>
          <p className="text-xl font-semibold">Heading 3</p>
          <p>Body text</p>
          <p className="text-muted-foreground">Secondary text</p>
        </div>
      </Section>

      <Section id="icons" title="Icons (Lucide)">
        <div className="flex flex-wrap items-center gap-6">
          <PlusIcon /> <SearchIcon /> <SettingsIcon /> <Trash2Icon /> <InboxIcon /> <ShieldCheckIcon />
        </div>
      </Section>

      <Section id="components" title="shadcn/ui components">
        <div className="flex flex-col gap-6">
          <div className="flex flex-wrap gap-2">
            <Button>Default</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="destructive">Destructive</Button>
            <Button variant="outline" onClick={() => toast("Saved", { description: "Every save is confirmed." })}>
              Show toast
            </Button>
          </div>
          <Field>
            <FieldLabel htmlFor="demo-input">Text input</FieldLabel>
            <Input id="demo-input" placeholder="Type here" />
          </Field>
          <div className="flex flex-wrap items-center gap-4">
            <label className="flex items-center gap-2 text-sm">
              <Checkbox defaultChecked /> Checkbox
            </label>
            <label className="flex items-center gap-2 text-sm">
              <Switch /> Switch
            </label>
            <Badge>Badge</Badge>
            <Badge variant="outline">Outline</Badge>
            <Avatar>
              <AvatarFallback>A</AvatarFallback>
            </Avatar>
          </div>
          <Tabs defaultValue="a">
            <TabsList>
              <TabsTrigger value="a">Tab A</TabsTrigger>
              <TabsTrigger value="b">Tab B</TabsTrigger>
            </TabsList>
            <TabsContent value="a">Content A</TabsContent>
            <TabsContent value="b">Content B</TabsContent>
          </Tabs>
          <Skeleton className="h-8 w-full" />
        </div>
      </Section>

      <Section id="ai-elements" title="AI Elements">
        <div className="flex flex-col gap-6">
          <Plan
            title="Plan: build the feature"
            steps={[
              { title: "Read the story", status: "done" },
              { title: "Write the plan", status: "running" },
              { title: "Generate code", status: "pending" },
              { title: "Run tests", status: "pending" },
            ]}
          />
          <Confirmation
            icon={<ShieldCheckIcon />}
            title="Approve the implementation plan?"
            description="The agent pauses here until you decide."
            onApprove={() => toast("Approved")}
            onDeny={() => toast("Rejected")}
          />
          <Terminal title="Ran build" output={"> next build\n✓ Compiled successfully"} />
          <Terminal title="Lint exited with code 1" status="error" defaultOpen output={"app/page.tsx\n  4:7  error  'x' is unused"} />
          <TestResults
            tests={[
              { name: "creates a user", passed: true },
              { name: "updates a profile", passed: false, failure: "Expected status 200, received 500" },
            ]}
          />
          <Suggestions items={["Approve", "Request changes", "Stop"]} onPick={(v) => toast(v)} />
        </div>
      </Section>

      <Section id="hitl" title="HITL gates (DecisionCard, Confirmation, PlayBar)">
        <HitlGates />
      </Section>

      <Section id="shell" title="Shell & layout (AppShell slots, MasterDetailLayout, SidePanel, ProfileMenu)">
        <p className="mb-4 text-sm text-muted-foreground">
          The sidebar on this page shows the AppShell slots: nav badge, header action (New chat) and the profile menu footer. Below: a resizable list, detail and context pane.
        </p>
        <ShellDemo />
      </Section>

      <h2 className="mb-1 text-xl font-semibold">Run &amp; review</h2>
      <p className="mb-4 text-sm text-muted-foreground">One section per component. Each shows its variations and sizes.</p>

      <Section id="progress-ring" title="ProgressRing">
        <p className="mb-4 text-sm text-muted-foreground">
          Props: <code>value</code> (0–100) and <code>size</code> (<code>sm</code> 16px · <code>md</code> 24px, default · <code>lg</code> 32px).
        </p>
        <div className="flex flex-col gap-8">
          <VariantGrid
            heading="Value × size"
            columns={["Small", "Medium", "Large"]}
            rows={[0, 50, 100].map((v) => ({
              label: `${v}%`,
              cells: (["sm", "md", "lg"] as const).map((sz) => <ProgressRing key={sz} value={v} size={sz} label={`${v} percent`} />),
            }))}
          />
          <VariantGrid
            heading="With label (e.g. a run chip) — Step 4 of 7 at each size"
            columns={["Small", "Medium", "Large"]}
            rows={[
              {
                label: "Step 4 of 7",
                cells: [
                  <span key="sm" className="inline-flex items-center gap-1.5 text-xs"><ProgressRing value={57} size="sm" label="Step 4 of 7" /> Step 4 of 7</span>,
                  <span key="md" className="inline-flex items-center gap-2 text-sm"><ProgressRing value={57} size="md" label="Step 4 of 7" /> Step 4 of 7</span>,
                  <span key="lg" className="inline-flex items-center gap-2 text-base"><ProgressRing value={57} size="lg" label="Step 4 of 7" /> Step 4 of 7</span>,
                ],
              },
            ]}
          />
        </div>
      </Section>

      <Section id="run-timeline" title="RunTimeline">
        <p className="mb-4 text-sm text-muted-foreground">
          Props: <code>steps</code> (name, status <code>done | current | todo | error</code>, note, time, evidence).
        </p>
        <div className="grid gap-8 md:grid-cols-2">
          <Variant label="In progress (current step open)">
            <RunTimeline
              steps={[
                { name: "Gather context", status: "done", time: "0:42", evidence: ["Read the story and acceptance criteria", "Found 2 linked items"] },
                { name: "Read design frames", status: "done", time: "1:10", evidence: ["Variant A and Variant B found", "No note says which one ships"] },
                { name: "Plan changes", status: "done", time: "0:55" },
                { name: "Implement", status: "current", note: "Waiting for your answer", time: "now", evidence: ["Paused to ask about the button destination"] },
                { name: "Write tests", status: "todo" },
                { name: "Human approval", status: "todo", note: "Pauses for a person" },
                { name: "Open for review", status: "todo" },
              ]}
            />
          </Variant>
          <Variant label="Failed step">
            <RunTimeline
              steps={[
                { name: "Gather context", status: "done", time: "0:42" },
                { name: "Plan changes", status: "done", time: "0:55" },
                { name: "Compile", status: "error", note: "Failed after 3 attempts", time: "4:10", evidence: ["error: cannot find module 'x'", "Retry limit reached"] },
                { name: "Write tests", status: "todo" },
              ]}
            />
          </Variant>
        </div>
      </Section>

      <Section id="activity-list" title="ActivityList">
        <p className="mb-4 text-sm text-muted-foreground">
          Props: <code>items</code> (time, text), <code>title</code>, <code>footer</code>.
        </p>
        <div className="grid gap-8 md:grid-cols-2">
          <Variant label="With items and footer action">
            <ActivityList
              items={[
                { time: "09:41", text: "Paused at Implement to ask about the button destination" },
                { time: "09:26", text: "Started from the story" },
              ]}
              footer={<Button variant="link" className="h-auto w-fit p-0">Open the full log</Button>}
            />
          </Variant>
          <Variant label="Empty">
            <ActivityList items={[]} />
          </Variant>
        </div>
      </Section>

      <Section id="diff-view" title="DiffView">
        <p className="mb-4 text-sm text-muted-foreground">
          Props: <code>file</code>, <code>diff</code> (unified diff text), <code>mode</code> / <code>defaultMode</code> (<code>split</code> | <code>inline</code>), <code>originalLabel</code>, <code>modifiedLabel</code>.
          Same experience as the VS Code diff editor: side by side or inline, line numbers, word-level highlights, hidden-lines bars, previous/next change, copy. Use the toggle in each header to switch.
        </p>
        <div className="flex flex-col gap-8">
          <Variant label="Side by side (horizontal) — original left, modified right">
            <DiffView file="src/cart/total.ts" diff={sampleDiff} defaultMode="split" originalLabel="Original (main)" modifiedLabel="Modified (feature branch)" />
          </Variant>
          <Variant label="Inline (vertical) — removed lines above added lines">
            <DiffView file="src/cart/total.ts" diff={sampleDiff} defaultMode="inline" />
          </Variant>
          <Variant label="New file (all additions)">
            <DiffView file="src/new-file.ts" diff={"@@ -0,0 +1,3 @@\n+export function hello() {\n+  return \"hello\";\n+}"} />
          </Variant>
          <Variant label="Deleted file (all removals)">
            <DiffView file="src/old-file.ts" diff={"@@ -1,3 +0,0 @@\n-export function bye() {\n-  return \"bye\";\n-}"} />
          </Variant>
          <Variant label="No changes">
            <DiffView file="src/same.ts" diff="" />
          </Variant>
        </div>
      </Section>

      <Section id="preview-frame" title="PreviewFrame">
        <p className="mb-4 text-sm text-muted-foreground">
          Props: <code>src</code> (preview URL), <code>title</code>. Switch desktop / tablet / phone with the toggle above the frame.
        </p>
        <div className="flex flex-col gap-8">
          <Variant label="With a preview">
            <PreviewFrame src="/patterns" title="Sample rendered preview" />
          </Variant>
          <Variant label="No preview yet">
            <PreviewFrame title="Empty preview" />
          </Variant>
        </div>
      </Section>

      <h2 className="mb-3 text-xl font-semibold">Page patterns</h2>
      <Section id="listpage" title="ListPage (data / loading / empty / error)">
        <div className="flex flex-col gap-8">
          <ListPage title="Data" columns={columns} rows={sample} getRowId={(r) => r.id} />
          <ListPage title="Loading" columns={columns} rows={[]} getRowId={(r: Row) => r.id} loading />
          <ListPage title="Empty" columns={columns} rows={[]} getRowId={(r: Row) => r.id} emptyTitle="Nothing here yet" emptyDescription="Create your first item." />
          <ListPage title="Error" columns={columns} rows={[]} getRowId={(r: Row) => r.id} error="We couldn't load the list." onRetry={() => {}} />
        </div>
      </Section>
      <Section id="detailpage" title="DetailPage">
        <DetailPage title="Item title" subtitle="Subtitle" fields={[{ label: "Label", value: "Value" }, { label: "Status", value: "Active" }]} />
      </Section>
      <Section id="formpage" title="FormPage">
        <FormPage title="Form title" onSubmit={() => {}} onCancel={() => {}}>
          <Field>
            <FieldLabel htmlFor="f1">Field one</FieldLabel>
            <Input id="f1" />
          </Field>
          <Field>
            <FieldLabel htmlFor="f2">Field two</FieldLabel>
            <Input id="f2" />
          </Field>
        </FormPage>
      </Section>
      <Section id="states" title="EmptyState / ErrorState">
        <div className="flex flex-col gap-6">
          <EmptyState title="No results" description="Try changing your filters." action={<Button variant="outline">Clear filters</Button>} />
          <ErrorState message="Something went wrong." onRetry={() => {}} />
        </div>
      </Section>
    </AppShell>
  );
}
