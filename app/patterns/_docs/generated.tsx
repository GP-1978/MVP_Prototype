"use client";

import { DetailPage, EmptyState, ErrorState, FormPage, ListPage, ActivityList, FieldList, InboxRow, PreviewFrame, type InboxStatus } from "@/components/patterns";
import { ItemGroup } from "@/components/ui/item";
import { DiffView, PromptInput, RunTimeline } from "@/components/ai-elements";
import { ProgressRing } from "@/components/ui/progress-ring";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { HitlGates, PromptInputDemo, QueueDemo, ShellDemo, Variant, VariantGrid, columns, demoModels, sample, sampleDiff, type Row } from "./shared";

export function ProgressRingDoc() {
  return (
    <>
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
    </>
  );
}

export function RunTimelineDoc() {
  return (
    <>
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
    </>
  );
}

export function ActivityListDoc() {
  return (
    <>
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
    </>
  );
}

export function DiffViewDoc() {
  return (
    <>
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
    </>
  );
}

export function PreviewFrameDoc() {
  return (
    <>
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
    </>
  );
}

export function PromptInputDoc() {
  return (
    <>
        <p className="mb-4 text-sm text-muted-foreground">
          Layout (like Claude): text field on top; below it, one <code>+</code> button on the left (its menu holds add files, your own <code>menuItems</code> and a Connectors submenu, so new add-ons stack there), and <code>model</code> + <code>mic</code> + <code>send</code> on the right. Hover any icon for an explainer tooltip.
          Every extra is optional. Props: <code>onSubmit</code>, <code>onStop</code>, <code>defaultText</code>, <code>note</code>, <code>disabled</code>, <code>submitting</code>, <code>allowAttachments</code>, <code>menuItems</code>, <code>connectors</code>, <code>models</code>, <code>voice</code>.
        </p>
        <div className="flex flex-col gap-8">
          <Variant label="Full — try it: hover and open the +, pick a model, use the mic, type and send">
            <PromptInputDemo />
          </Variant>

          <Variant label="Bar states — the bar is only dimmed when disabled; an empty bar is a normal enabled bar">
            <div className="grid gap-6 md:grid-cols-2">
              <Variant label="Idle (empty) — bar enabled, send inactive">
                <PromptInput onSubmit={() => {}} placeholder="Message…" models={demoModels} connectors={[{ id: "jira", label: "Jira", connected: false }]} voice />
              </Variant>
              <Variant label="Has text — send active">
                <PromptInput onSubmit={() => {}} defaultText="Use the Home variant" models={demoModels} connectors={[{ id: "jira", label: "Jira", connected: true }]} voice />
              </Variant>
              <Variant label="Sending — send becomes Stop">
                <PromptInput onSubmit={() => {}} onStop={() => {}} submitting defaultText="Use the Home variant" models={demoModels} voice />
              </Variant>
              <Variant label="Disabled — bar and every control off">
                <PromptInput onSubmit={() => {}} disabled defaultText="Use the Home variant" placeholder="This conversation is closed." models={demoModels} connectors={[{ id: "jira", label: "Jira", connected: true }]} voice />
              </Variant>
              <Variant label="Listening — mic active (red, pulsing)">
                <PromptInput onSubmit={() => {}} placeholder="Listening…" voice={{ listening: true, onToggle: () => {} }} />
              </Variant>
              <Variant label="Mic unsupported — mic disabled">
                <PromptInput onSubmit={() => {}} voice={{ listening: false, supported: false, onToggle: () => {} }} />
              </Variant>
            </div>
          </Variant>

          <Variant label="Button state reference">
            <div className="overflow-x-auto rounded-lg border">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b bg-muted/50 text-left text-muted-foreground">
                    <th className="px-4 py-2 font-medium">Button</th>
                    <th className="px-4 py-2 font-medium">State</th>
                    <th className="px-4 py-2 font-medium">When</th>
                    <th className="px-4 py-2 font-medium">Looks / does</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Send", "Inactive", "No text, no files", "Muted, does nothing; the bar stays enabled"],
                    ["Send", "Active", "Text or files present", "Filled primary; Enter or click sends"],
                    ["Send", "Sending", "A reply is being produced", "Becomes Stop (square); click stops"],
                    ["Send", "Disabled", "Bar disabled", "Greyed out, unclickable"],
                    ["Mic", "Idle", "Not recording", "Ghost icon; click starts"],
                    ["Mic", "Listening", "Recording", "Red, pulsing, pressed; click stops"],
                    ["Mic", "Disabled", "Unsupported or bar disabled", "Greyed out"],
                    ["+ (add) · Model", "Enabled / Disabled", "Disabled together with the bar", "+ opens add files, extras and Connectors; hover shows a tooltip"],
                  ].map(([b, st, when, what]) => (
                    <tr key={b + st} className="border-b last:border-0">
                      <th className="px-4 py-2 text-left font-medium">{b}</th>
                      <td className="px-4 py-2">{st}</td>
                      <td className="px-4 py-2 text-muted-foreground">{when}</td>
                      <td className="px-4 py-2 text-muted-foreground">{what}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Variant>

          <Variant label="Minimal — text and send only">
            <PromptInput onSubmit={() => {}} allowAttachments={false} placeholder="Ask AAVA…" />
          </Variant>
        </div>
    </>
  );
}

export function InboxRowDoc() {
  return (
    <>
        <p className="mb-4 text-sm text-muted-foreground">
          Props: <code>status</code> (<code>access | question | approval | reply | review | running | queued | done</code>), <code>title</code>, <code>meta</code>, <code>source</code>, <code>sourceKind</code> (<code>ticket | chat</code>), <code>trail</code>, <code>isNew</code>, <code>selected</code>, <code>progress</code>, <code>position</code>, move up/down.
        </p>
        <div className="flex flex-col gap-8">
          <Variant label="Every status">
            <ItemGroup>
              {(
                [
                  ["access", "Investigate checkout bundle size", "Needs read access to the build config", "Your chat · waiting 12 min", "chat"],
                  ["question", "Empty cart state for checkout", "Asks: Home or Recently viewed?", "PAY-1423 · Jira · waiting 3 min", "ticket"],
                  ["approval", "Replace legacy date picker", "Wants approval to swap date libraries", "#8812 · Azure DevOps · waiting 25 min", "ticket"],
                  ["reply", "Plan the Tailwind upgrade", "Asks: create 4 tasks, one per package?", "Your chat · waiting since yesterday", "chat"],
                  ["review", "Dark mode tokens for Settings", "Done · 2 contrast warnings to check", "#8790 · Azure DevOps · waiting 2 h", "ticket"],
                  ["running", "Promo code field validation", "Writing tests · 7 of 8 pass", "PAY-1431 · Jira · started 18 min ago", "ticket"],
                  ["queued", "Toast notification spacing", "Waiting for a free slot", "PAY-1445 · Jira", "ticket"],
                  ["done", "Pagination component", "Accepted 8:12", "PAY-1402 · Jira", "ticket"],
                ] as const
              ).map(([status, title, meta, source, kind]) => (
                <InboxRow key={status} status={status as InboxStatus} title={title} meta={meta} source={source} sourceKind={kind} progress={60} position={1} />
              ))}
            </ItemGroup>
          </Variant>
          <div className="grid gap-8 md:grid-cols-2">
            <Variant label="Selected, new dot and trailing time">
              <ItemGroup>
                <InboxRow status="question" title="Empty cart state for checkout" meta="Asks: Home or Recently viewed?" source="PAY-1423 · Jira" selected trail="3 min" />
                <InboxRow status="review" title="Order summary card" meta="Done · 12 tests pass" source="PAY-1398 · Jira" isNew trail="1 h" />
              </ItemGroup>
            </Variant>
            <Variant label="Queue with move up / down">
              <QueueDemo />
            </Variant>
          </div>
        </div>
    </>
  );
}

export function FieldListDoc() {
  return (
    <>
        <p className="mb-4 text-sm text-muted-foreground">
          Props: <code>fields</code> (label, value), <code>layout</code> (<code>stacked</code> | <code>inline</code>).
        </p>
        <div className="grid gap-8 md:grid-cols-2">
          <Variant label="Stacked (narrow panels)">
            <FieldList
              fields={[
                { label: "Type", value: "Story" },
                { label: "Status", value: <Badge variant="secondary">In progress</Badge> },
                { label: "Assignee", value: "Alex Sample" },
                { label: "Sprint", value: "Sprint 24 — a deliberately long value that wraps onto several lines to show wrapping" },
              ]}
            />
          </Variant>
          <Variant label="Inline (wider panels)">
            <FieldList
              layout="inline"
              fields={[
                { label: "Type", value: "Story" },
                { label: "Status", value: <Badge variant="secondary">In progress</Badge> },
                { label: "Assignee", value: "Alex Sample" },
                { label: "Sprint", value: "Sprint 24 — a deliberately long value that wraps onto several lines to show wrapping" },
              ]}
            />
          </Variant>
        </div>
    </>
  );
}

export function ListPageDoc() {
  return (
    <>
        <div className="flex flex-col gap-8">
          <ListPage title="Data" columns={columns} rows={sample} getRowId={(r) => r.id} />
          <ListPage title="Loading" columns={columns} rows={[]} getRowId={(r: Row) => r.id} loading />
          <ListPage title="Empty" columns={columns} rows={[]} getRowId={(r: Row) => r.id} emptyTitle="Nothing here yet" emptyDescription="Create your first item." />
          <ListPage title="Error" columns={columns} rows={[]} getRowId={(r: Row) => r.id} error="We couldn't load the list." onRetry={() => {}} />
        </div>
    </>
  );
}

export function DetailPageDoc() {
  return (
    <>
        <DetailPage title="Item title" subtitle="Subtitle" fields={[{ label: "Label", value: "Value" }, { label: "Status", value: "Active" }]} />
    </>
  );
}

export function FormPageDoc() {
  return (
    <>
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
    </>
  );
}

export function StatesDoc() {
  return (
    <>
        <div className="flex flex-col gap-6">
          <EmptyState title="No results" description="Try changing your filters." action={<Button variant="outline">Clear filters</Button>} />
          <ErrorState message="Something went wrong." onRetry={() => {}} />
        </div>
    </>
  );
}

export function DecisionCardDoc() {
  return (
    <>
        <HitlGates />
    </>
  );
}

export function MasterDetailDoc() {
  return (
    <>
        <p className="mb-4 text-sm text-muted-foreground">
          The sidebar on this page shows the AppShell slots: nav badge, header action (New chat) and the profile menu footer. Below: a resizable list, detail and context pane.
        </p>
        <ShellDemo />
    </>
  );
}
