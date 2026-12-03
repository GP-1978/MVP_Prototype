"use client";

import { SidePanel } from "@/components/patterns";
import type { Run } from "@/app/_sample/api";
import { Placeholder } from "../_shared/Placeholder";
import { useWorkspace } from "../frame/workspace-context";

// The right-hand panel for a run: Run / Context / Code tabs. Owned by task P1-B.
// The tab contents below are placeholders; the open, close, widen and tab state already work.
export function ContextPanel({ run }: { run: Run }) {
  const ws = useWorkspace();
  const folder = "app/_features/run-shell/";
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
        { value: "run", label: "Run", content: <Placeholder task="P1-B" title="Run tab" folder={folder} builds={["Run timeline with evidence", "Activity list", "Open the full log"]} /> },
        { value: "context", label: "Context", content: <Placeholder task="P1-B" title="Context tab" folder={folder} builds={["Story details: type, status, assignee", "Acceptance criteria", "Linked items and sources"]} /> },
        { value: "code", label: "Code", content: <Placeholder task="P1-B" title="Code tab" folder={folder} builds={["Changed files", "Diff view (split and inline)", "Edit in the Code editor"]} /> },
      ]}
    />
  );
}
