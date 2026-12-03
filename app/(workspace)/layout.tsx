import type { ReactNode } from "react";
import { listRuns } from "@/app/_sample/api";
import { WorkspaceFrame } from "@/app/_features/frame/WorkspaceFrame";

// The product frame (sidebar | inbox | detail | context panel). Phase 0; not edited by screen tasks.
export default async function WorkspaceRouteLayout({ children }: { children: ReactNode }) {
  const runs = await listRuns();
  return <WorkspaceFrame runs={runs}>{children}</WorkspaceFrame>;
}
