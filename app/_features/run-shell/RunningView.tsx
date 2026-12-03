import type { Run } from "@/app/_sample/api";
import { Placeholder, RunFacts } from "../_shared/Placeholder";

// Task P1-B. Shown for status: running, paused, failed.
export function RunningView({ run }: { run: Run }) {
  return (
    <Placeholder
      task="P1-B"
      title="Run in progress"
      folder="app/_features/run-shell/"
      builds={["Run card with the current step and progress", "Run controls: pause, resume, retry, add info, kill (asks first)", "Failed step: plain-language error and next step", "Paused and waiting states"]}
    >
      <RunFacts run={run} />
    </Placeholder>
  );
}
