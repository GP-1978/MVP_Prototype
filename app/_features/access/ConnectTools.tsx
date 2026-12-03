"use client";

import { useRouter } from "next/navigation";
import { AuthLayout } from "@/components/patterns";
import { Button } from "@/components/ui/button";
import { Placeholder } from "../_shared/Placeholder";

// Task P3-B (A2). Route: /connect.
export function ConnectTools() {
  const router = useRouter();
  return (
    <AuthLayout appName="AAVA" appMark="A" title="Connect your tools" description="AAVA needs these to fetch stories, read the repository and run builds." size="md">
      <Placeholder task="P3-B" title="Connect your tools" folder="app/_features/access/" builds={["Connection status for Jira, Azure DevOps, GitHub and CI", "Reconnect, retry and connect actions", "Continue enabled once everything is connected"]}>
        <div>
          <Button onClick={() => router.push("/")}>Continue</Button>
        </div>
      </Placeholder>
    </AuthLayout>
  );
}
