"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Placeholder } from "../_shared/Placeholder";

// Task P2-A. Route: /new (shown in the middle panel over the inbox).
export function NewRunSheet() {
  const router = useRouter();
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 p-6">
      <Placeholder
        task="P2-A"
        title="New run: story ID"
        folder="app/_features/new-run/"
        builds={["Story ID field with the source auto-detected (Jira or Azure DevOps)", "Fetching, not found, wrong project and tracker-down states", "Start, which opens the confirm-the-story gate"]}
      >
        <div>
          <Button variant="outline" onClick={() => router.push("/")}>
            Cancel
          </Button>
        </div>
      </Placeholder>
    </div>
  );
}
