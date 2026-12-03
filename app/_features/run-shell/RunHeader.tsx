"use client";

import { ChevronLeftIcon, CodeIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { PageHeader, RunChip } from "@/components/patterns";
import { Button } from "@/components/ui/button";
import type { Run } from "@/app/_sample/api";
import { useWorkspace } from "../frame/workspace-context";

// Header shown above every run view. Owned by task P1-B (this Phase 0 version already works:
// it shows the story and the two chips that open the context panel). P1-B refines it.
const eyebrows: Record<Run["status"], string> = {
  "story-fetched": "Confirm the story · AAVA is waiting",
  "choosing-process": "Choose a process · AAVA is waiting",
  running: "Running",
  paused: "Paused",
  failed: "A step failed",
  "awaiting-plan": "Plan approval · AAVA is waiting",
  "awaiting-review": "Code review · AAVA is waiting",
  escalated: "Needs you · retries used up",
  completed: "Completed",
};

const runEyebrows = { running: "Running", paused: "Paused", failed: "A step failed", killed: "Stopped by you" } as const;

export function RunHeader({ run }: { run: Run }) {
  const ws = useWorkspace();
  const router = useRouter();
  const files = run.diffs?.length ?? 0;
  return (
    <div>
      <Button variant="ghost" size="sm" className="-ml-2 mb-2 md:hidden" onClick={() => router.push("/")}>
        <ChevronLeftIcon /> Inbox
      </Button>
      <PageHeader
        eyebrow={ws.runStatus[run.id] ? runEyebrows[ws.runStatus[run.id]] : eyebrows[run.status]}
        title={run.story.title}
        meta={
          <>
            {run.story.key} · {run.story.source}
            {run.process ? ` · ${run.process.name}` : ""}
          </>
        }
        actions={
          <>
            <RunChip label={run.stepLabel} progress={run.percent} pressed={ws.panelOpen && ws.panelTab === "run"} onClick={() => ws.togglePanelTab("run")} />
            {files > 0 && <RunChip label={`Code · ${files} file${files === 1 ? "" : "s"}`} icon={<CodeIcon />} pressed={ws.panelOpen && ws.panelTab === "code"} onClick={() => ws.togglePanelTab("code")} />}
          </>
        }
      />
    </div>
  );
}
