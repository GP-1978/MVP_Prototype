import type { ReactNode } from "react";
import { WorkspaceFrame } from "@/app/_features/frame/WorkspaceFrame";

// The product frame (sidebar | inbox | detail | context panel). Phase 0; not edited by screen tasks.
export default function WorkspaceRouteLayout({ children }: { children: ReactNode }) {
  return <WorkspaceFrame>{children}</WorkspaceFrame>;
}
