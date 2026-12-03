import type { Run } from "@/app/_sample/api";
import { Placeholder, RunFacts } from "../_shared/Placeholder";

// Task P1-E. Shown for status: completed (gate 5).
export function PrHandoff({ run }: { run: Run }) {
  return (
    <Placeholder
      task="P1-E"
      title="PR handed off"
      folder="app/_features/pr-handoff/"
      builds={["PR link, summary, branch, process and model used", "Build and test results", "HITL decisions made", "Tracker write-back: done and failed states"]}
    >
      <RunFacts run={run} />
    </Placeholder>
  );
}
