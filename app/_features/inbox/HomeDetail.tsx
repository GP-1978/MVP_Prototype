"use client";

import { PlusIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { EmptyState } from "@/components/patterns";
import { Button } from "@/components/ui/button";

// PHASE 0: what the middle panel shows on Home before anything is selected. Owned by task P1-A.
export function HomeDetail() {
  const router = useRouter();
  return (
    <div className="p-6">
      <EmptyState
        title="Select something, or start a new run"
        description="Pick an item from the inbox, or give AAVA a story ID."
        action={
          <Button onClick={() => router.push("/new")}>
            <PlusIcon /> New run
          </Button>
        }
      />
    </div>
  );
}
