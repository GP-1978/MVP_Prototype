"use client";

import { useState } from "react";
import { ActivityList, EmptyState, FieldList, SidePanel } from "@/components/patterns";
import { DiffView, RunTimeline, Sources } from "@/components/ai-elements";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { text } from "@/lib/ui-tokens";
import type { Run } from "@/app/_sample/api";
import { useWorkspace } from "../frame/workspace-context";

// The right-hand panel for a run: Run / Context / Code tabs. Task P1-B.
const RECENT = 5;

function RunTab({ run }: { run: Run }) {
  const [all, setAll] = useState(false);
  const items = all ? run.activity : run.activity.slice(0, RECENT);
  return (
    <div className="flex flex-col gap-6 p-4">
      <section className="flex flex-col gap-3" aria-label="Steps">
        <h3 className={text.groupTitle}>Steps</h3>
        {run.steps.length === 0 ? <p className={text.meta}>No steps yet.</p> : <RunTimeline steps={run.steps} />}
      </section>
      <ActivityList
        items={items}
        footer={
          run.activity.length > RECENT && (
            <Button variant="link" className="h-auto self-start p-0" onClick={() => setAll((v) => !v)}>
              {all ? "Show fewer" : `Show all ${run.activity.length}`}
            </Button>
          )
        }
      />
    </div>
  );
}

function ContextTab({ run }: { run: Run }) {
  const s = run.story;
  return (
    <div className="flex flex-col gap-6 p-4">
      <FieldList
        fields={[
          { label: "Story", value: `${s.key} · ${s.title}` },
          { label: "Type", value: s.type },
          { label: "Source", value: s.source },
          { label: "Repository", value: s.repo },
          { label: "Labels", value: s.labels.length ? <span className="flex flex-wrap gap-1">{s.labels.map((l) => <Badge key={l} variant="secondary">{l}</Badge>)}</span> : "None" },
          { label: "Linked items", value: s.linkedItems },
          { label: "Attachments", value: s.attachments },
        ]}
      />
      <section className="flex flex-col gap-2" aria-label="Acceptance criteria">
        <h3 className={text.groupTitle}>Acceptance criteria</h3>
        {s.acceptanceCriteria.length === 0 ? (
          <p className={text.meta}>None written on the story.</p>
        ) : (
          <ul className="list-disc ps-5 text-sm">
            {s.acceptanceCriteria.map((c) => <li key={c}>{c}</li>)}
          </ul>
        )}
      </section>
      <section className="flex flex-col gap-2" aria-label="Sources">
        <h3 className={text.groupTitle}>Sources</h3>
        {s.grounded ? <Sources sources={run.sources} /> : <Sources sources={[]} status="error" error={s.groundingError} />}
      </section>
    </div>
  );
}

function CodeTab({ run }: { run: Run }) {
  const diffs = run.diffs ?? [];
  if (diffs.length === 0) {
    return (
      <div className="p-4">
        <EmptyState title="No code yet" description="Changed files appear here once the run starts writing code." />
      </div>
    );
  }
  return (
    <div className="flex flex-col gap-4 p-4">
      <p className={text.meta}>
        {diffs.length} changed {diffs.length === 1 ? "file" : "files"}
      </p>
      {diffs.map((d) => (
        <DiffView key={d.file} file={d.file} diff={d.diff} defaultMode="inline" />
      ))}
    </div>
  );
}

export function ContextPanel({ run }: { run: Run }) {
  const ws = useWorkspace();
  return (
    <SidePanel
      eyebrow="Run"
      title={run.process?.name ?? "No process chosen yet"}
      meta={`${run.story.key} · started ${run.startedAgo}`}
      value={ws.panelTab}
      onValueChange={ws.setPanelTab}
      onClose={() => ws.setPanelOpen(false)}
      wide={ws.panelWide}
      onToggleWide={() => ws.setPanelWide((w) => !w)}
      tabs={[
        { value: "run", label: "Run", content: <RunTab key={run.id} run={run} /> },
        { value: "context", label: "Context", content: <ContextTab run={run} /> },
        { value: "code", label: "Code", content: <CodeTab run={run} /> },
      ]}
    />
  );
}
