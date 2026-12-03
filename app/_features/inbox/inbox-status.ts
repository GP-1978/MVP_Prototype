import type { InboxStatus } from "@/components/patterns";
import type { Run } from "@/app/_sample/api";

// How a run shows in the inbox. Owned by task P1-A.
export function inboxStatusOf(run: Run): InboxStatus {
  switch (run.status) {
    case "story-fetched":
    case "choosing-process":
    case "escalated":
    case "failed":
      return "question";
    case "awaiting-plan":
      return "approval";
    case "awaiting-review":
      return "review";
    case "running":
    case "paused":
      return "running";
    case "completed":
      return "done";
  }
}

/** Runs that are waiting on the person. */
export function needsYou(run: Run): boolean {
  return ["story-fetched", "choosing-process", "awaiting-plan", "awaiting-review", "escalated", "failed"].includes(run.status);
}

export function metaOf(run: Run): string {
  switch (run.status) {
    case "story-fetched":
      return "Confirm this is the right story";
    case "choosing-process":
      return "Choose how to run it";
    case "awaiting-plan":
      return "Wants approval for its plan";
    case "awaiting-review":
      return "Done · ready for your review";
    case "escalated":
      return "Build failed after 3 attempts";
    case "failed":
      return run.error?.title ?? "A step failed";
    case "paused":
      return "Paused by you";
    case "running":
      return run.stepLabel;
    case "completed":
      return run.pr ? `PR #${run.pr.number} is open` : "Completed";
  }
}
