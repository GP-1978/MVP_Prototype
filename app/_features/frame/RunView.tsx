import type { ReactNode } from "react";
import type { Run } from "@/app/_sample/api";
import { EscalationGate } from "../gate-escalation/EscalationGate";
import { PlanGate } from "../gate-plan/PlanGate";
import { ProcessGate } from "../gate-process/ProcessGate";
import { ReviewGate } from "../gate-review/ReviewGate";
import { StoryGate } from "../gate-story/StoryGate";
import { PrHandoff } from "../pr-handoff/PrHandoff";
import { RunHeader } from "../run-shell/RunHeader";
import { RunningView } from "../run-shell/RunningView";

// PHASE 0 (frame owner only; no other task edits this file). It is already fully wired:
// the run's status picks the view. Each view lives in its own task folder, so people only
// ever edit their own files.
function viewFor(run: Run): ReactNode {
  switch (run.status) {
    case "story-fetched":
      return <StoryGate run={run} />;
    case "choosing-process":
      return <ProcessGate run={run} />;
    case "running":
    case "paused":
    case "failed":
      return <RunningView run={run} />;
    case "awaiting-plan":
      return <PlanGate run={run} />;
    case "awaiting-review":
      return <ReviewGate run={run} />;
    case "escalated":
      return <EscalationGate run={run} />;
    case "completed":
      return <PrHandoff run={run} />;
  }
}

export function RunView({ run }: { run: Run }) {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 p-6">
      <RunHeader run={run} />
      {viewFor(run)}
    </div>
  );
}
