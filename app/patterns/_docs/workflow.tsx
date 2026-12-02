"use client";

import Link from "next/link";
import { useState } from "react";
import { ExternalLinkIcon } from "lucide-react";
import { toast } from "sonner";
import { PageHeader, PlayBar, ProfileMenu, SidePanel } from "@/components/patterns";
import { Button } from "@/components/ui/button";
import { text } from "@/lib/ui-tokens";
import { cn } from "@/lib/utils";
import { Variant } from "./shared";

export function PlayBarDoc() {
  const [pos, setPos] = useState(2);
  return (
    <div className="flex flex-col gap-8">
      <p className="text-sm text-muted-foreground">
        Props: <code>position</code> (1-based), <code>total</code>, <code>onPrevious</code>, <code>onNext</code>, <code>onExit</code>, <code>done</code>. The screen decides which item shows at each position.
      </p>
      <Variant label="Middle of the queue (try Previous / Next)">
        <PlayBar position={pos} total={4} onPrevious={() => setPos((p) => p - 1)} onNext={() => setPos((p) => p + 1)} onExit={() => setPos(1)} />
      </Variant>
      <Variant label="First item (Previous disabled)">
        <PlayBar position={1} total={4} onPrevious={() => {}} onNext={() => {}} onExit={() => {}} />
      </Variant>
      <Variant label="Last item, handled">
        <PlayBar position={4} total={4} done onPrevious={() => {}} onNext={() => {}} onExit={() => {}} />
      </Variant>
    </div>
  );
}

export function PageHeaderDoc() {
  return (
    <div className="flex flex-col gap-8">
      <p className="text-sm text-muted-foreground">
        Props: <code>title</code>, <code>subtitle</code>, <code>eyebrow</code>, <code>meta</code>, <code>back</code>, <code>actions</code>.
      </p>
      <Variant label="Title and subtitle">
        <PageHeader title="Account settings" subtitle="Manage your profile and notifications." />
      </Variant>
      <Variant label="Eyebrow, meta line and actions">
        <PageHeader
          eyebrow="Question · AAVA is waiting"
          title="Empty cart state for checkout"
          meta={<><Button variant="link" size="sm" className="h-auto p-0">PAY-1423</Button> · Jira · UI Component Builder</>}
          actions={<Button variant="outline">Open in Jira</Button>}
        />
      </Variant>
      <Variant label="With back link (small screens)">
        <PageHeader back={{ label: "Inbox", onClick: () => toast("Back") }} title="Replace legacy date picker" />
      </Variant>
    </div>
  );
}

export function ProfileMenuDoc() {
  return (
    <div className="flex flex-col gap-8">
      <p className="text-sm text-muted-foreground">
        Props: <code>name</code>, <code>items</code> (label, onSelect, separated). Place it in the app shell&apos;s <code>footer</code>; in the collapsed sidebar it shrinks to the avatar.
      </p>
      <Variant label="Open the menu">
        <div className="w-64 rounded-lg border bg-sidebar p-2">
          <ProfileMenu
            name="Alex Sample"
            items={[
              { label: "Settings", onSelect: () => toast("Settings") },
              { label: "Golden agents", onSelect: () => toast("Golden agents") },
              { label: "Sign out", onSelect: () => toast("Signed out"), separated: true },
            ]}
          />
        </div>
      </Variant>
    </div>
  );
}

export function SidePanelDoc() {
  return (
    <div className="flex flex-col gap-8">
      <p className="text-sm text-muted-foreground">
        Props: <code>title</code>, <code>eyebrow</code>, <code>meta</code>, <code>onClose</code>, <code>wide</code> / <code>onToggleWide</code>, and either <code>children</code> or <code>tabs</code> (value, label, content).
      </p>
      <div className="grid gap-8 md:grid-cols-2">
        <Variant label="With tabs">
          <div className="h-96 overflow-hidden rounded-lg border">
            <SidePanel
              eyebrow="Run"
              title="UI Component Builder"
              meta="Started 18 min ago · Step 4 of 7"
              onClose={() => toast("Close")}
              onToggleWide={() => toast("Toggle width")}
              tabs={[
                { value: "run", label: "Run", content: <p className={text.meta}>Run steps go here.</p> },
                { value: "context", label: "Context", content: <p className={text.meta}>Ticket details go here.</p> },
                { value: "code", label: "Code", content: <p className={text.meta}>Changed files go here.</p> },
              ]}
            />
          </div>
        </Variant>
        <Variant label="Without tabs">
          <div className="h-96 overflow-hidden rounded-lg border">
            <SidePanel title="Details" meta="Any content" onClose={() => toast("Close")}>
              <p className={text.meta}>Free content goes here.</p>
            </SidePanel>
          </div>
        </Variant>
      </div>
    </div>
  );
}

function Cell({ name, className }: { name: string; className?: string }) {
  return (
    <div className={cn("flex min-h-32 items-center justify-center rounded-md border border-dashed bg-muted/40 p-3 text-center text-sm text-muted-foreground", className)}>
      {name}
    </div>
  );
}

export function AppShellDoc() {
  return (
    <div className="flex flex-col gap-8">
      <p className="text-sm text-muted-foreground">
        This docs site is an <code>AppShell</code>: a collapsible sidebar (full or icon rail; off-canvas on phones) and a top bar. Props: <code>nav</code> (label, href or onClick, active, icon, <code>badge</code> pill, muted <code>count</code>), <code>sidebarContent</code>, <code>appName</code>, <code>appMark</code>, <code>headerAction</code>, <code>footer</code>, <code>topBar</code>, <code>topBarActions</code>, <code>padded</code>.
      </p>
      <Variant label="Slots">
        <div className="grid gap-4 md:grid-cols-[14rem_1fr]">
          <div className="flex flex-col gap-2 rounded-lg border bg-sidebar p-3">
            <Cell name="Brand mark + name, collapse" className="min-h-12" />
            <Cell name="headerAction (e.g. New chat)" className="min-h-12" />
            <Cell name="nav / sidebarContent" />
            <Cell name="footer (ProfileMenu)" className="min-h-12" />
          </div>
          <div className="flex flex-col gap-2 rounded-lg border p-3">
            <Cell name="Top bar: collapse, topBarActions, theme toggle" className="min-h-12" />
            <Cell name="children (padded, or full-height with padded={false})" className="min-h-48" />
          </div>
        </div>
      </Variant>
      <Variant label="Full-screen example">
        <div>
          <Button variant="outline" render={<Link href="/patterns/workspace" />}>
            Open the workspace shell <ExternalLinkIcon />
          </Button>
        </div>
      </Variant>
    </div>
  );
}

export function WorkspaceLayoutDoc() {
  return (
    <div className="flex flex-col gap-8">
      <p className="text-sm text-muted-foreground">
        The whole product frame in four cells. Props: <code>shell</code> (sidebar config), <code>list</code>, <code>detail</code>, <code>panel</code>, <code>panelOpen</code>, <code>showDetail</code>. Structure only: any content goes in each cell.
      </p>
      <Variant label="The four cells">
        <div className="grid gap-2 md:grid-cols-[12rem_1fr_1.4fr_1fr]">
          <Cell name="1 · Sidebar (collapsible)" className="min-h-56" />
          <Cell name="2 · Inbox / list" className="min-h-56" />
          <Cell name="3 · Conversation / detail" className="min-h-56" />
          <Cell name="4 · Context panel (collapsible)" className="min-h-56" />
        </div>
      </Variant>
      <Variant label="Responsive behaviour">
        <ul className="list-disc ps-5 text-sm text-muted-foreground">
          <li>768px and wider: all four cells side by side; the three panels are resizable; the context cell collapses with its close button.</li>
          <li>Under 768px: one cell at a time (inbox, conversation, or the context cell full-screen); the sidebar is off-canvas behind a slim top bar. The context cell is never a drawer.</li>
        </ul>
      </Variant>
      <Variant label="Full-screen example (empty shells)">
        <div>
          <Button variant="outline" render={<Link href="/patterns/workspace" />}>
            Open the workspace shell <ExternalLinkIcon />
          </Button>
        </div>
      </Variant>
    </div>
  );
}
