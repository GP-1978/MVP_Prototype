"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { ExternalLinkIcon, GitBranchIcon, ServerIcon, TicketIcon } from "lucide-react";
import { toast } from "sonner";
import { PromptInput, Thread, type ThreadMessage } from "@/components/ai-elements";
import { ConnectionStatus, type Connection, RunControls, type RunStatus } from "@/components/patterns";
import { Button } from "@/components/ui/button";
import { Variant } from "./shared";

const failure = {
  title: "The tracker didn't respond",
  detail: "Jira returned a 503 while fetching the story (attempt 1).",
  nextStep: "Retry the step now, or add information and re-run it.",
};

function RunControlsPlayground() {
  const [status, setStatus] = useState<RunStatus>("running");
  const [busy, setBusy] = useState(false);
  const act = (next: RunStatus) => {
    setBusy(true);
    setTimeout(() => {
      setStatus(next);
      setBusy(false);
    }, 600);
  };
  return (
    <div className="flex flex-col gap-3">
      <RunControls
        status={status}
        busy={busy}
        stepLabel="Step 4 of 7 · Implement"
        error={failure}
        onPause={() => act("paused")}
        onResume={() => act("running")}
        onRetry={() => act("running")}
        onProvideInfo={() => toast("Open the prompt bar to add information")}
        onKill={() => act("killed")}
      />
      <div className="flex flex-wrap gap-2 border-t pt-3">
        <span className="text-xs text-muted-foreground">Simulate:</span>
        {(["running", "waiting", "failed", "completed"] as RunStatus[]).map((s) => (
          <Button key={s} size="xs" variant="outline" onClick={() => setStatus(s)}>
            {s}
          </Button>
        ))}
      </div>
    </div>
  );
}

export function RunControlsDoc() {
  const rows: [string, string, string][] = [
    ["Running", "Pause · Kill run", "The run is executing a step."],
    ["Paused", "Resume · Add info · Kill run", "Stopped by the person; nothing runs until Resume."],
    ["Step failed", "Retry step · Add info · Kill run", "A node failed (for example a 4xx/5xx from upstream). The error is shown in plain language with the next step."],
    ["Waiting for you", "Kill run", "Paused at an approval gate. The gate is the pause, so there is no Pause; answer the gate to continue."],
    ["Completed", "(none)", "Finished; the PR is open."],
    ["Stopped", "(none)", "Killed by the person. The branch is kept; no PR is created."],
  ];
  return (
    <div className="flex flex-col gap-8">
      <p className="text-sm text-muted-foreground">
        Props: <code>status</code>, <code>stepLabel</code>, <code>error</code> (title, detail, nextStep), <code>busy</code>, <code>onPause</code>, <code>onResume</code>, <code>onRetry</code>, <code>onProvideInfo</code>, <code>onKill</code>. Kill always asks first and says what is kept.
      </p>
      <Variant label="Try it — pause, resume, kill (asks first), or simulate other states">
        <RunControlsPlayground />
      </Variant>
      <Variant label="Every status">
        <div className="grid gap-6 md:grid-cols-2">
          <RunControls status="running" stepLabel="Step 4 of 7 · Implement" onPause={() => {}} onKill={() => {}} />
          <RunControls status="paused" stepLabel="Step 4 of 7 · Implement" onResume={() => {}} onProvideInfo={() => {}} onKill={() => {}} />
          <RunControls status="failed" stepLabel="Step 2 of 7 · Fetch story" error={failure} onRetry={() => {}} onProvideInfo={() => {}} onKill={() => {}} />
          <RunControls status="waiting" stepLabel="Plan approval" onKill={() => {}} />
          <RunControls status="completed" stepLabel="PR opened" />
          <RunControls status="killed" stepLabel="Stopped at step 4" />
        </div>
      </Variant>
      <Variant label="What is offered in each status (the spec)">
        <div className="overflow-x-auto rounded-lg border">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-muted/50 text-left text-muted-foreground">
                <th className="px-4 py-2 font-medium">Status</th>
                <th className="px-4 py-2 font-medium">Controls</th>
                <th className="px-4 py-2 font-medium">Meaning</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(([a, b, c]) => (
                <tr key={a} className="border-b last:border-0">
                  <th className="px-4 py-3 text-left font-medium">{a}</th>
                  <td className="px-4 py-3">{b}</td>
                  <td className="px-4 py-3 text-muted-foreground">{c}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Variant>
    </div>
  );
}

const connections: Connection[] = [
  { id: "jira", name: "Jira", detail: "PROJ · 3 projects", state: "connected", icon: <TicketIcon /> },
  { id: "ado", name: "Azure DevOps", state: "needs-reconnect", problem: "Your access expired. Reconnect to fetch stories.", icon: <TicketIcon /> },
  { id: "github", name: "GitHub", state: "error", problem: "Repository ascendion/aava isn't reachable. Check access and retry.", icon: <GitBranchIcon /> },
  { id: "ci", name: "Ascendion CI/CD", state: "not-connected", detail: "Builds and tests run here.", icon: <ServerIcon /> },
];

export function ConnectionStatusDoc() {
  return (
    <div className="flex flex-col gap-8">
      <p className="text-sm text-muted-foreground">
        Props: <code>connections</code> (id, name, detail, <code>state</code>, problem, icon), <code>onAction</code>. Status is an icon and words; an action is offered whenever the person can fix it.
      </p>
      <Variant label="All four states">
        <ConnectionStatus connections={connections} onAction={(id, s) => toast(`${s === "connected" ? "" : "Action"}: ${id}`)} />
      </Variant>
      <Variant label="All connected">
        <ConnectionStatus connections={connections.slice(0, 1).concat([{ id: "gh2", name: "GitHub", detail: "Read and write on ascendion/aava", state: "connected", icon: <GitBranchIcon /> }])} />
      </Variant>
    </div>
  );
}

export function AuthLayoutDoc() {
  return (
    <div className="flex flex-col gap-8">
      <p className="text-sm text-muted-foreground">
        A centred card with no sidebar, for sign-in and the connect-your-trackers step. Props: <code>title</code>, <code>description</code>, <code>children</code>, <code>footer</code>, <code>appName</code>, <code>appMark</code>, <code>size</code> (<code>sm</code> | <code>md</code>). Full page, so it has its own route.
      </p>
      <Variant label="Full-screen example: sign in with SSO, then connect your trackers">
        <div>
          <Button variant="outline" render={<Link href="/patterns/auth" />}>
            Open the sign-in example <ExternalLinkIcon />
          </Button>
        </div>
      </Variant>
    </div>
  );
}

const seed: ThreadMessage[] = [
  { id: "1", role: "agent", time: "09:41", text: "I gathered the context, compared both Figma variants and planned the change. I stopped at step 4 because the ticket doesn't say which button destination ships." },
  { id: "2", role: "user", time: "09:43", text: "Use the Home variant." },
];

function ThreadPlayground() {
  const [messages, setMessages] = useState<ThreadMessage[]>(seed);
  const [working, setWorking] = useState(false);
  const n = useRef(3);
  return (
    <div className="flex flex-col gap-3">
      <Thread messages={messages} working={working} className="h-72 rounded-lg border p-3" />
      <PromptInput
        placeholder="Reply to AAVA…"
        label="Reply to AAVA"
        onSubmit={(m) => {
          setMessages((all) => [...all, { id: String(n.current++), role: "user", text: m.text || "(attachment)" }]);
          setWorking(true);
          setTimeout(() => {
            setMessages((all) => [...all, { id: String(n.current++), role: "agent", text: "Got it. I'm implementing that now and will bring the result back for review." }]);
            setWorking(false);
          }, 1500);
        }}
      />
    </div>
  );
}

export function ThreadDoc() {
  return (
    <div className="flex flex-col gap-8">
      <p className="text-sm text-muted-foreground">
        Props: <code>messages</code> (id, role <code>agent | user</code>, text, author, time), <code>agentName</code>, <code>working</code>, <code>empty</code>, <code>className</code> (give it a height). Follows the newest message while you are at the bottom; a button jumps back if you scroll up.
      </p>
      <Variant label="Try it — send a message">
        <ThreadPlayground />
      </Variant>
      <div className="grid gap-8 md:grid-cols-2">
        <Variant label="Working">
          <Thread messages={seed.slice(0, 1)} working className="h-56 rounded-lg border p-3" />
        </Variant>
        <Variant label="Empty">
          <Thread messages={[]} className="h-56 rounded-lg border p-3" />
        </Variant>
      </div>
    </div>
  );
}
