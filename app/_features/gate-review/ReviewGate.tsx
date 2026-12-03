import type { Run } from "@/app/_sample/api";
import { Placeholder, RunFacts } from "../_shared/Placeholder";

// Task P1-D. Shown for status: awaiting-review (gate 3).
export function ReviewGate({ run }: { run: Run }) {
  return (
    <Placeholder
      task="P1-D"
      title="Code review"
      folder="app/_features/gate-review/"
      builds={["Decision card: approve, request changes or stop", "Tabs: diff (split and inline), tests, build log, rendered preview", "Guardrail flagged and blocked alerts", "No-preview state for non-UI changes"]}
    >
      <RunFacts run={run} />
    </Placeholder>
  );
}
