import type { Run } from "@/app/_sample/api";
import { Placeholder, RunFacts } from "../_shared/Placeholder";

// Task P2-B. Shown for status: story-fetched (gate 1).
export function StoryGate({ run }: { run: Run }) {
  return (
    <Placeholder
      task="P2-B"
      title="Confirm the story"
      folder="app/_features/gate-story/"
      builds={["Decision card: is this the right story?", "Fetched fields and acceptance criteria", "Grounded-on-repo badge; failed retrieval shown, never silent", "Confirm or change the story ID"]}
    >
      <RunFacts run={run} />
    </Placeholder>
  );
}
