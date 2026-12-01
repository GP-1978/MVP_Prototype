"use client";

import type { ReactNode } from "react";
import { InboxIcon, PlusIcon, SearchIcon, SettingsIcon, Trash2Icon, ShieldCheckIcon } from "lucide-react";
import { toast } from "sonner";
import { AppShell, DetailPage, EmptyState, ErrorState, FormPage, ListPage, PageHeader } from "@/components/patterns";
import { Confirmation, Plan, Suggestions, Terminal, TestResults } from "@/components/ai-elements";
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

export default function PatternsPage() {
  return (
    <AppShell>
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
