import type { ReactNode } from "react";
import { AppShell } from "@/components/patterns";
import { DocsNav } from "../_docs/docs-nav";

// Storybook-style docs: grouped sidebar navigation, one component per page.
export default function DocsLayout({ children }: { children: ReactNode }) {
  return (
    <AppShell appName="Design system" appMark="D" sidebarContent={<DocsNav />}>
      <div className="mx-auto w-full max-w-5xl">{children}</div>
    </AppShell>
  );
}
