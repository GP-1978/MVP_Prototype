import Link from "next/link";
import type { Run } from "@/app/_sample/api";
import { Button } from "@/components/ui/button";
import { Placeholder, RunFacts } from "../_shared/Placeholder";

// Task P4-A. Route: /runs/[id]/record.
export function RunRecord({ run }: { run: Run }) {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 p-6">
      <Placeholder
        task="P4-A"
        title="Run record"
        folder="app/_features/record/"
        builds={["Metric tiles: time, cost, tokens, retries, first-pass", "Tokens per step chart and table", "Tools called, grounding scores", "Audit trail: who approved what, how long it waited, and why"]}
      >
        <RunFacts run={run} />
        <div>
          <Button variant="outline" render={<Link href={`/runs/${run.id}`} />}>
            Back to the run
          </Button>
        </div>
      </Placeholder>
    </div>
  );
}
