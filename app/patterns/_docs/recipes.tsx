"use client";

import { useState } from "react";
import { ArrowRightIcon, CheckIcon, CircleCheckIcon, CircleXIcon, ClockIcon, CodeIcon, FrameIcon, ImageIcon, PaperclipIcon, PauseIcon, PlayIcon, ShieldAlertIcon, ShieldCheckIcon, SparklesIcon } from "lucide-react";
import { toast } from "sonner";
import { ModelBadge, Sources, TestResults } from "@/components/ai-elements";
import { DecisionCard, FieldList, RunCard, RunChip, SectionHeader } from "@/components/patterns";
import { Alert, AlertAction, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { Progress } from "@/components/ui/progress";
import { Spinner } from "@/components/ui/spinner";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Variant } from "./shared";

/* ───────────── New components ───────────── */

export function SectionHeaderDoc() {
  return (
    <div className="flex flex-col gap-8">
      <p className="text-sm text-muted-foreground">
        Props: <code>title</code>, <code>hint</code>, <code>action</code>, <code>level</code> (<code>2 | 3</code>). The heading over a group of rows.
      </p>
      <Variant label="Title and hint">
        <SectionHeader title="Waiting on you" hint="blockers first, then longest waiting" />
      </Variant>
      <Variant label="With an action">
        <SectionHeader title="Completed today" action={<Button variant="link" className="h-auto p-0">View all</Button>} />
      </Variant>
    </div>
  );
}

export function RunChipDoc() {
  const [open, setOpen] = useState<"run" | "code" | undefined>("run");
  return (
    <div className="flex flex-col gap-8">
      <p className="text-sm text-muted-foreground">
        Props: <code>label</code>, <code>progress</code> (0–100, shows a ring), <code>icon</code>, <code>pressed</code>, <code>onClick</code>. A toggle in a detail header: filled while its panel is open.
      </p>
      <Variant label="Try it — each chip toggles its panel">
        <div className="flex flex-wrap gap-2">
          <RunChip label="Step 4 of 7" progress={57} pressed={open === "run"} onClick={() => setOpen(open === "run" ? undefined : "run")} />
          <RunChip label="Code · 1 file" icon={<CodeIcon />} pressed={open === "code"} onClick={() => setOpen(open === "code" ? undefined : "code")} />
        </div>
      </Variant>
      <Variant label="States">
        <div className="flex flex-wrap gap-2">
          <RunChip label="Step 1 of 7" progress={14} />
          <RunChip label="Step 7 of 7" progress={100} pressed />
          <RunChip label="Context" icon={<FrameIcon />} />
        </div>
      </Variant>
    </div>
  );
}

export function RunCardDoc() {
  return (
    <div className="flex flex-col gap-8">
      <p className="text-sm text-muted-foreground">
        Props: <code>eyebrow</code>, <code>now</code>, <code>percent</code> (omit for indeterminate), <code>detail</code>, <code>actions</code>, <code>onSeeSteps</code>.
      </p>
      <div className="grid gap-8 md:grid-cols-2">
        <Variant label="Running with progress">
          <RunCard
            now="Writing tests · 7 of 8 pass"
            percent={87}
            detail="Started 18 min ago"
            actions={<Button variant="outline"><PauseIcon /> Pause</Button>}
            onSeeSteps={() => toast("See every step")}
          />
        </Variant>
        <Variant label="Paused">
          <RunCard eyebrow="Paused" now="Implement · step 4 of 7" percent={57} actions={<Button><PlayIcon /> Resume</Button>} onSeeSteps={() => {}} />
        </Variant>
        <Variant label="Queued, indeterminate">
          <RunCard eyebrow="Queued" now="Waiting for a free slot" detail="Position 2 in the queue" />
        </Variant>
      </div>
    </div>
  );
}

/* ───────────── Recipes (compositions of existing components) ───────────── */

export function NewRunSheetDoc() {
  const [open, setOpen] = useState(false);
  const [prompt, setPrompt] = useState("");
  return (
    <div className="flex flex-col gap-8">
      <p className="text-sm text-muted-foreground">
        A recipe from <code>Dialog</code>, <code>Field</code>, <code>Textarea</code>, <code>Input</code> and <code>Button</code>. Start is disabled until there is a prompt; Cancel closes without saving.
      </p>
      <Variant label="Open it">
        <div>
          <Button onClick={() => setOpen(true)}>New run</Button>
        </div>
      </Variant>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>New run</DialogTitle>
            <DialogDescription>Describe what you want built. AAVA picks a process and adds it to Up next.</DialogDescription>
          </DialogHeader>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="nr-prompt">Prompt</FieldLabel>
              <Textarea id="nr-prompt" value={prompt} onChange={(e) => setPrompt(e.target.value)} placeholder="e.g. Build the coupon banner from the design using our Button and Card" />
            </Field>
            <Field>
              <FieldLabel htmlFor="nr-link">Link (design or story)</FieldLabel>
              <Input id="nr-link" type="url" placeholder="https://…" />
            </Field>
            <div>
              <Button variant="outline" size="sm">
                <PaperclipIcon /> Attach a file
              </Button>
            </div>
          </FieldGroup>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button
              disabled={!prompt.trim()}
              onClick={() => {
                setOpen(false);
                setPrompt("");
                toast("Run started");
              }}
            >
              Start
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export function InboxFurnitureDoc() {
  return (
    <div className="flex flex-col gap-8">
      <p className="text-sm text-muted-foreground">
        The furniture around the inbox rows: date line with Play mode, greeting, tabs with counts, a section header, and the completed footer. All from existing components.
      </p>
      <Variant label="Top of the inbox">
        <div className="flex max-w-xl flex-col gap-4 rounded-lg border p-4">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">Tuesday, 1 December</p>
            <Button variant="outline" size="sm">
              <PlayIcon /> Play mode
            </Button>
          </div>
          <h1 className="text-3xl font-semibold tracking-tight">Good morning, Alex</h1>
          <div className="flex items-start gap-3 text-sm">
            <Avatar size="sm">
              <AvatarFallback>
                <SparklesIcon aria-hidden="true" />
              </AvatarFallback>
            </Avatar>
            <p>4 items are blocked on you, 2 are ready for your review, and I&apos;m working on 4.</p>
          </div>
          <Tabs defaultValue="actions">
            <TabsList className="w-full">
              <TabsTrigger value="actions">
                Actions <Badge>6</Badge>
              </TabsTrigger>
              <TabsTrigger value="progress">
                In progress <Badge variant="secondary">4</Badge>
              </TabsTrigger>
              <TabsTrigger value="queued">
                Queued <Badge variant="secondary">3</Badge>
              </TabsTrigger>
            </TabsList>
          </Tabs>
          <SectionHeader title="Waiting on you" hint="blockers first, then longest waiting" />
        </div>
      </Variant>
      <Variant label="Bottom of the inbox">
        <div className="flex max-w-xl items-center justify-between rounded-lg border p-4 text-sm">
          <span className="text-muted-foreground">Completed today · 3</span>
          <Button variant="link" className="h-auto p-0">
            View all
          </Button>
        </div>
      </Variant>
    </div>
  );
}

export function ContextChipsDoc() {
  const [on, setOn] = useState<string>();
  const chips = [
    { id: "figma", label: "Design · Cart empty states", icon: <FrameIcon /> },
    { id: "img", label: "cart-empty-annotated.png", icon: <ImageIcon /> },
    { id: "code", label: "EmptyCart.tsx", icon: <CodeIcon /> },
  ];
  return (
    <div className="flex flex-col gap-8">
      <p className="text-sm text-muted-foreground">
        What the agent looked at, as chips that open the matching panel. A recipe from <code>Button variant=&quot;outline&quot;</code> with an icon; use <code>aria-pressed</code> for the open one. Goes inside a Decision card.
      </p>
      <Variant label="Click a chip">
        <div className="flex flex-col gap-2">
          <p className="text-sm font-medium">What I looked at · opens on the right</p>
          <div className="flex flex-wrap gap-2">
            {chips.map((c) => (
              <Button key={c.id} variant={on === c.id ? "secondary" : "outline"} size="sm" aria-pressed={on === c.id} onClick={() => setOn(on === c.id ? undefined : c.id)}>
                {c.icon} {c.label} <ArrowRightIcon />
              </Button>
            ))}
          </div>
        </div>
      </Variant>
    </div>
  );
}

function detect(v: string) {
  if (/^[A-Z][A-Z0-9]+-\d+$/.test(v)) return "Jira";
  if (/^#?\d{3,}$/.test(v)) return "Azure DevOps";
  return undefined;
}

function StoryIdField({ value, fetching, error }: { value: string; fetching?: boolean; error?: string }) {
  const src = detect(value);
  return (
    <Field data-invalid={error ? true : undefined}>
      <FieldLabel htmlFor="story-id">Story ID</FieldLabel>
      <InputGroup>
        <InputGroupInput id="story-id" value={value} readOnly aria-invalid={Boolean(error)} placeholder="PROJ-123 or a work item number" />
        <InputGroupAddon align="inline-end">{fetching ? <Spinner /> : src ? <Badge variant="secondary">{src}</Badge> : null}</InputGroupAddon>
      </InputGroup>
      {error && <FieldError>{error}</FieldError>}
    </Field>
  );
}

export function StoryIdEntryDoc() {
  const [v, setV] = useState("");
  const src = detect(v);
  return (
    <div className="flex flex-col gap-8">
      <p className="text-sm text-muted-foreground">
        A recipe from <code>Field</code>, <code>InputGroup</code> and <code>Badge</code>. The source (Jira or Azure DevOps) is detected from the ID format and shown as a badge; fetching shows a spinner; errors are plain language with the next step.
      </p>
      <Variant label="Try it — type PROJ-123 (Jira) or 4521 (Azure DevOps)">
        <Field>
          <FieldLabel htmlFor="story-try">Story ID</FieldLabel>
          <InputGroup>
            <InputGroupInput id="story-try" value={v} onChange={(e) => setV(e.target.value.trim())} placeholder="PROJ-123 or a work item number" />
            <InputGroupAddon align="inline-end">{src ? <Badge variant="secondary">{src}</Badge> : null}</InputGroupAddon>
          </InputGroup>
        </Field>
      </Variant>
      <div className="grid gap-8 md:grid-cols-2">
        <Variant label="Empty">
          <StoryIdField value="" />
        </Variant>
        <Variant label="Fetching">
          <StoryIdField value="PROJ-123" fetching />
        </Variant>
        <Variant label="Not found">
          <StoryIdField value="PROJ-999" error="We couldn't find PROJ-999 in Jira. Check the ID, or pick another project." />
        </Variant>
        <Variant label="Tracker down">
          <StoryIdField value="PROJ-123" error="Jira didn't respond. Try again in a moment." />
        </Variant>
      </div>
    </div>
  );
}

export function StoryConfirmationDoc() {
  const fields = [
    { label: "Title", value: "Empty cart state for checkout" },
    { label: "Type", value: "Story" },
    { label: "Labels", value: "checkout, ui" },
    { label: "Acceptance criteria", value: "The empty cart shows a way back to products; copy is friendly." },
    { label: "Linked items", value: "2 linked, 1 attachment" },
  ];
  return (
    <div className="flex flex-col gap-8">
      <p className="text-sm text-muted-foreground">
        Gate 1. A recipe from <code>DecisionCard</code>, <code>FieldList</code>, <code>Badge</code> and <code>Sources</code>. The grounding status is always visible; a failed retrieval is shown, never silent.
      </p>
      <Variant label="Grounded">
        <DecisionCard
          label="Story confirmation"
          question="Is this the right story?"
          why="I fetched it from Jira. Confirm before I continue."
          waitingSince="waiting 3 min"
          actions={[
            { label: "Change story ID", variant: "outline", onClick: () => toast("Change story ID") },
            { label: "Confirm", onClick: () => toast("Confirmed") },
          ]}
        >
          <FieldList fields={fields} layout="inline" />
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="secondary">
              <CircleCheckIcon /> Grounded on repo ascendion/aava
            </Badge>
          </div>
          <Sources sources={[{ title: "Coding standards", kind: "Knowledge base" }, { title: "Architecture notes", kind: "Knowledge base" }]} />
        </DecisionCard>
      </Variant>
      <Variant label="Grounding failed">
        <DecisionCard
          label="Story confirmation"
          question="Is this the right story?"
          why="I fetched the story, but I couldn't load the repository."
          actions={[
            { label: "Retry", variant: "outline", onClick: () => toast("Retrying") },
            { label: "Confirm anyway", onClick: () => toast("Confirmed") },
          ]}
        >
          <FieldList fields={fields.slice(0, 3)} layout="inline" />
          <Alert variant="destructive">
            <CircleXIcon />
            <AlertTitle>Not grounded on the repository</AlertTitle>
            <AlertDescription>The repository connector timed out. Answers may miss your code. Retry, or continue without it.</AlertDescription>
          </Alert>
        </DecisionCard>
      </Variant>
    </div>
  );
}

const library = [
  { name: "UI Component Builder", tags: "React · Story" },
  { name: "Dependency Upgrade", tags: "Java · .NET" },
  { name: "Accessibility Fixer", tags: "React · Bug" },
  { name: "Investigate", tags: "Question" },
  { name: "Plan", tags: "Epic" },
];

export function ProcessLibraryDoc() {
  return (
    <div className="flex flex-col gap-8">
      <p className="text-sm text-muted-foreground">
        When no ranked match fits, the person browses or searches the library. A recipe from <code>Command</code>: type to filter, arrow keys to move, Enter to choose.
      </p>
      <Variant label="Search the library — try “react” or “zzz”">
        <Command className="max-w-md rounded-lg border">
          <CommandInput placeholder="Search processes…" />
          <CommandList>
            <CommandEmpty>No process matches. Try another word, or ask in the chat.</CommandEmpty>
            <CommandGroup heading="Processes">
              {library.map((p) => (
                <CommandItem key={p.name} value={`${p.name} ${p.tags}`} onSelect={() => toast(`Selected ${p.name}`)}>
                  <span className="flex flex-col">
                    <span>{p.name}</span>
                    <span className="text-xs text-muted-foreground">{p.tags}</span>
                  </span>
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </Variant>
    </div>
  );
}

export function GuardrailAlertDoc() {
  return (
    <div className="flex flex-col gap-8">
      <p className="text-sm text-muted-foreground">
        A guardrail result, shown with the reason and where it applied (story input, generated code, or PR content). <strong>Flagged</strong> warns and can be overridden; <strong>blocked</strong> stops the run and goes to the escalation gate. A recipe from <code>Alert</code>.
      </p>
      <Variant label="Flagged — can be overridden">
        <Alert>
          <ShieldAlertIcon />
          <AlertTitle>
            Guardrail flagged this <Badge variant="outline">Generated code</Badge>
          </AlertTitle>
          <AlertDescription>The change adds a dependency that isn&apos;t on the approved list. Review it before approving.</AlertDescription>
          <AlertAction>
            <Button size="sm" variant="outline" onClick={() => toast("Overridden, and logged")}>
              Override
            </Button>
          </AlertAction>
        </Alert>
      </Variant>
      <Variant label="Blocked — the run stops">
        <Alert variant="destructive">
          <ShieldAlertIcon />
          <AlertTitle>
            Guardrail blocked this run <Badge variant="outline">PR content</Badge>
          </AlertTitle>
          <AlertDescription>The PR description contains what looks like a secret. The run has moved to the escalation gate so you can decide what to do.</AlertDescription>
        </Alert>
      </Variant>
    </div>
  );
}

export function LoopCountersDoc() {
  return (
    <div className="flex flex-col gap-8">
      <p className="text-sm text-muted-foreground">
        The refinement loop and the retry limit (3). A recipe from <code>Badge</code>, <code>Progress</code> and <code>Alert</code>: the count is always words, with a bar as a second cue.
      </p>
      <div className="grid gap-8 md:grid-cols-2">
        <Variant label="Refinement in progress">
          <div className="flex flex-col gap-2">
            <Badge variant="outline" className="w-fit">
              Refinement 2 of 3
            </Badge>
            <Progress value={66} aria-label="Refinement 2 of 3" />
          </div>
        </Variant>
        <Variant label="Build retry">
          <div className="flex flex-col gap-2">
            <Badge variant="outline" className="w-fit">
              Attempt 2 of 3
            </Badge>
            <Progress value={66} aria-label="Attempt 2 of 3" />
          </div>
        </Variant>
      </div>
      <Variant label="Limit reached">
        <Alert>
          <ClockIcon />
          <AlertTitle>Refinement limit reached (3 of 3)</AlertTitle>
          <AlertDescription>Approve the plan as it is, edit it yourself, or stop the run.</AlertDescription>
        </Alert>
      </Variant>
    </div>
  );
}

export function PrHandoffDoc() {
  return (
    <div className="flex flex-col gap-8">
      <p className="text-sm text-muted-foreground">
        The last gate. A recipe from <code>Card</code>, <code>FieldList</code>, <code>ModelBadge</code>, <code>TestResults</code> and <code>Table</code>. The PR is left open; review and merge happen outside AAVA.
      </p>
      <Variant label="PR opened and written back to the tracker">
        <Card>
          <CardContent className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-col gap-1">
                <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Pull request opened</p>
                <h3 className="text-lg font-semibold">#482 · Empty cart state for checkout</h3>
              </div>
              <Button render={<a href="#" />} variant="outline">
                Open the PR
              </Button>
            </div>
            <FieldList
              layout="inline"
              fields={[
                { label: "Story", value: "PROJ-123 · Jira" },
                { label: "Branch", value: "feature/proj-123-empty-cart" },
                { label: "Process", value: "UI Component Builder" },
                { label: "Model", value: <ModelBadge name="Claude Sonnet" version="5.5" /> },
                { label: "Tracker", value: <Badge variant="secondary"><CheckIcon /> Link and status written to PROJ-123</Badge> },
              ]}
            />
            <TestResults tests={[{ name: "renders the empty state", passed: true }, { name: "links back to products", passed: true }]} />
            <div className="overflow-x-auto rounded-lg border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Decision</TableHead>
                    <TableHead>By</TableHead>
                    <TableHead>Outcome</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow><TableCell>Story confirmation</TableCell><TableCell>Alex</TableCell><TableCell>Confirmed</TableCell></TableRow>
                  <TableRow><TableCell>Plan approval</TableCell><TableCell>Alex</TableCell><TableCell>Approved</TableCell></TableRow>
                  <TableRow><TableCell>Code review</TableCell><TableCell>Alex</TableCell><TableCell>Approved</TableCell></TableRow>
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </Variant>
      <Variant label="Write-back to the tracker failed">
        <Alert variant="destructive">
          <CircleXIcon />
          <AlertTitle>The PR is open, but PROJ-123 wasn&apos;t updated</AlertTitle>
          <AlertDescription>Jira rejected the update. Copy the PR link and add it to the story yourself, or retry.</AlertDescription>
          <AlertAction>
            <Button size="sm" variant="outline">Retry</Button>
          </AlertAction>
        </Alert>
      </Variant>
    </div>
  );
}

const audit = [
  { gate: "Story confirmation", decision: "Confirmed", reason: "", who: "Alex", waited: "3 min", when: "09:29" },
  { gate: "Plan approval", decision: "Edited", reason: "Add a test for the empty cart", who: "Alex", waited: "25 min", when: "09:58" },
  { gate: "Code review", decision: "Approved", reason: "", who: "Alex", waited: "1 h 10 min", when: "11:20" },
];

export function AuditTrailDoc() {
  return (
    <div className="flex flex-col gap-8">
      <p className="text-sm text-muted-foreground">
        Who approved what at each gate, and how long it waited. A recipe from <code>Table</code> and <code>Badge</code>; the decision is words plus an icon.
      </p>
      <Variant label="Audit trail">
        <div className="overflow-x-auto rounded-lg border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Gate</TableHead>
                <TableHead>Decision</TableHead>
                <TableHead>Reason</TableHead>
                <TableHead>By</TableHead>
                <TableHead>Waited</TableHead>
                <TableHead>Time</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {audit.map((a) => (
                <TableRow key={a.gate}>
                  <TableCell className="font-medium">{a.gate}</TableCell>
                  <TableCell>
                    <Badge variant="outline">
                      {a.decision === "Approved" || a.decision === "Confirmed" ? <ShieldCheckIcon /> : <CheckIcon />}
                      {a.decision}
                    </Badge>
                  </TableCell>
                  <TableCell className="whitespace-normal text-muted-foreground">{a.reason || "—"}</TableCell>
                  <TableCell>{a.who}</TableCell>
                  <TableCell>{a.waited}</TableCell>
                  <TableCell>{a.when}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Variant>
      <Variant label="Run still in progress (nothing decided yet)">
        <p className="rounded-lg border p-4 text-sm text-muted-foreground">No decisions yet. Each gate you answer will appear here with who decided and why.</p>
      </Variant>
    </div>
  );
}
