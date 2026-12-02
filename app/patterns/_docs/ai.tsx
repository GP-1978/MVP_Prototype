"use client";

import { ShieldCheckIcon } from "lucide-react";
import { toast } from "sonner";
import { Confirmation, Plan, Suggestions, Terminal, TestResults } from "@/components/ai-elements";
import { Variant } from "./shared";

export function PlanDoc() {
  return (
    <div className="flex flex-col gap-8">
      <p className="text-sm text-muted-foreground">
        Props: <code>title</code>, <code>steps</code> (title, status <code>done | running | pending | error</code>), <code>defaultOpen</code>.
      </p>
      <Variant label="Running">
        <Plan
          title="Plan: build the feature"
          steps={[
            { title: "Read the story", status: "done" },
            { title: "Write the plan", status: "running" },
            { title: "Generate code", status: "pending" },
            { title: "Run tests", status: "pending" },
          ]}
        />
      </Variant>
      <Variant label="Failed step">
        <Plan
          title="Plan: migrate imports"
          steps={[
            { title: "Scan usages", status: "done" },
            { title: "Rewrite imports", status: "error" },
            { title: "Run tests", status: "pending" },
          ]}
        />
      </Variant>
      <Variant label="Complete">
        <Plan
          title="Plan: add dark mode"
          defaultOpen={false}
          steps={[
            { title: "Add tokens", status: "done" },
            { title: "Add toggle", status: "done" },
          ]}
        />
      </Variant>
    </div>
  );
}

export function ConfirmationDoc() {
  return (
    <div className="flex flex-col gap-8">
      <p className="text-sm text-muted-foreground">
        Props: <code>title</code>, <code>description</code>, <code>icon</code>, <code>actions</code> (any number: label, onClick, variant) or the <code>onApprove</code> / <code>onDeny</code> shortcut.
      </p>
      <Variant label="Approve / deny shortcut">
        <Confirmation
          icon={<ShieldCheckIcon />}
          title="Approve the implementation plan?"
          description="The agent pauses here until you decide."
          onApprove={() => toast("Approved")}
          onDeny={() => toast("Rejected")}
        />
      </Variant>
      <Variant label="Three actions">
        <Confirmation
          title="Build failed after 3 attempts"
          description="Choose what happens next."
          actions={[
            { label: "Stop", variant: "outline", onClick: () => toast("Stopped") },
            { label: "Fix manually", variant: "outline", onClick: () => toast("Fix manually") },
            { label: "Retry", onClick: () => toast("Retrying") },
          ]}
        />
      </Variant>
    </div>
  );
}

export function SuggestionsDoc() {
  return (
    <div className="flex flex-col gap-8">
      <p className="text-sm text-muted-foreground">
        Props: <code>items</code> (strings), <code>onPick</code>.
      </p>
      <Variant label="One-click replies">
        <Suggestions items={["Approve", "Request changes", "Stop"]} onPick={(v) => toast(v)} />
      </Variant>
    </div>
  );
}

export function TerminalDoc() {
  return (
    <div className="flex flex-col gap-8">
      <p className="text-sm text-muted-foreground">
        Props: <code>title</code>, <code>output</code>, <code>status</code> (<code>running | error</code>), <code>defaultOpen</code>.
      </p>
      <Variant label="Succeeded (collapsed)">
        <Terminal title="Ran build" output={"> next build\n✓ Compiled successfully"} />
      </Variant>
      <Variant label="Failed (open)">
        <Terminal title="Lint exited with code 1" status="error" defaultOpen output={"app/page.tsx\n  4:7  error  'x' is unused"} />
      </Variant>
      <Variant label="Running">
        <Terminal title="Running tests" status="running" defaultOpen output={"> vitest run\n  ✓ creates a user"} />
      </Variant>
    </div>
  );
}

export function TestResultsDoc() {
  return (
    <div className="flex flex-col gap-8">
      <p className="text-sm text-muted-foreground">
        Props: <code>tests</code> (name, passed, failure).
      </p>
      <Variant label="With a failure">
        <TestResults
          tests={[
            { name: "creates a user", passed: true },
            { name: "updates a profile", passed: false, failure: "Expected status 200, received 500" },
          ]}
        />
      </Variant>
      <Variant label="All passed">
        <TestResults tests={[{ name: "creates a user", passed: true }, { name: "deletes a user", passed: true }]} />
      </Variant>
    </div>
  );
}
