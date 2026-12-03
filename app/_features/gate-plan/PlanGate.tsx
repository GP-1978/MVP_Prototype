import type { Run } from "@/app/_sample/api";
import { Placeholder, RunFacts } from "../_shared/Placeholder";

// Task P1-C. Shown for status: awaiting-plan (gate 2).
export function PlanGate({ run }: { run: Run }) {
  return (
    <Placeholder
      task="P1-C"
      title="Plan approval"
      folder="app/_features/gate-plan/"
      builds={["Decision card: approve, edit or reject the plan", "The plan and the sources it used", "Refinement conversation with the loop counter (2 of 3) and the limit-reached state", "Answered state with Undo"]}
    >
      <RunFacts run={run} />
    </Placeholder>
  );
}
