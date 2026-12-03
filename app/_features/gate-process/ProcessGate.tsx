import type { Run } from "@/app/_sample/api";
import { Placeholder, RunFacts } from "../_shared/Placeholder";

// Task P2-C. Shown for status: choosing-process.
export function ProcessGate({ run }: { run: Run }) {
  return (
    <Placeholder
      task="P2-C"
      title="Choose a process"
      folder="app/_features/gate-process/"
      builds={["Ranked matches with rationale, steps and approval gates", "Browse and search the process library", "No match state", "Selected state and the Run button"]}
    >
      <RunFacts run={run} />
    </Placeholder>
  );
}
