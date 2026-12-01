"use client";

import { AppShell, type AppShellProps } from "./AppShell";
import { MasterDetailLayout, type MasterDetailLayoutProps } from "./MasterDetailLayout";

// Pattern: WorkspaceLayout — the whole product frame in one piece:
//   collapsible sidebar (brand, New chat, nav with counts, profile at the bottom)
//   | inbox / list panel | conversation / detail panel | collapsible context panel (SidePanel).
// Use this for task-inbox style products. For simple pages use AppShell alone.
export type WorkspaceLayoutProps = MasterDetailLayoutProps & {
  /** Sidebar configuration: nav, appName, appMark, headerAction, footer. */
  shell: Omit<AppShellProps, "children" | "padded" | "topBar" | "topBarActions">;
};

export function WorkspaceLayout({ shell, ...layout }: WorkspaceLayoutProps) {
  return (
    <AppShell {...shell} topBar={false} padded={false}>
      <MasterDetailLayout {...layout} />
    </AppShell>
  );
}
