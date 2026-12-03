import type { Run } from "@/app/_sample/api";
import { Placeholder, RunFacts } from "../_shared/Placeholder";

// Task P3-A. Shown for status: escalated (gate 4).
export function EscalationGate({ run }: { run: Run }) {
  return (
    <Placeholder
      task="P3-A"
      title="Escalation"
      folder="app/_features/gate-escalation/"
      builds={["Decision card with three actions: fix manually, retry, stop", "Stack trace and the attempts made", "Build or test failure variants and the guardrail-blocked variant"]}
    >
      <RunFacts run={run} />
    </Placeholder>
  );
}
