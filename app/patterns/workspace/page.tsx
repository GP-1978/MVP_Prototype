"use client";

import { useState, type ReactNode } from "react";
import { SidePanel, WorkspaceLayout } from "@/components/patterns";
import { Button } from "@/components/ui/button";
import { useMediaQuery } from "@/hooks/use-media-query";

// Reference for the four-shell workspace layout. STRUCTURE ONLY — no real content.
//   1. Sidebar shell        (collapsible; full ↔ icon rail; off-canvas on phones)
//   2. Inbox shell          (list panel)
//   3. Conversation shell   (detail panel)
//   4. Context shell        (collapsible right cell; never a drawer)
// Resize the window to see the responsive behaviour.

function Shell({ name, note, children }: { name: string; note: string; children?: ReactNode }) {
  return (
    <div className="m-3 flex min-h-40 flex-col items-center justify-center gap-1 rounded-lg border border-dashed p-4 text-center text-muted-foreground">
      <p className="text-sm font-semibold text-foreground">{name}</p>
      <p className="text-xs">{note}</p>
      {children}
    </div>
  );
}

export default function WorkspacePage() {
  const [showDetail, setShowDetail] = useState(false);
  const [panelWide, setPanelWide] = useState(false);
  // The context cell starts open wherever the cells fit side by side (tablet and up).
  const wide = useMediaQuery("(min-width: 768px)");
  const [choice, setChoice] = useState<boolean>();
  const panelOpen = choice ?? wide;
  const setPanelOpen = (open: boolean | ((o: boolean) => boolean)) =>
    setChoice(typeof open === "function" ? open(panelOpen) : open);

  return (
    <WorkspaceLayout
      shell={{
        appName: "App name",
        appMark: "A",
        sidebarContent: <Shell name="Sidebar shell" note="Collapsible. Nav goes here." />,
        footer: <Shell name="Footer" note="Profile at the bottom" />,
      }}
      showDetail={showDetail}
      panelWide={panelWide}
      panelOpen={panelOpen}
      onPanelOpenChange={setPanelOpen}
      list={
        <Shell name="Inbox shell" note="List panel">
          <Button variant="outline" size="sm" className="mt-2 md:hidden" onClick={() => setShowDetail(true)}>
            Open conversation
          </Button>
        </Shell>
      }
      detail={
        <Shell name="Conversation shell" note="Detail panel">
          <div className="mt-2 flex gap-2">
            <Button variant="outline" size="sm" className="md:hidden" onClick={() => setShowDetail(false)}>
              Back to inbox
            </Button>
            <Button variant="outline" size="sm" onClick={() => setPanelOpen((o) => !o)}>
              {panelOpen ? "Collapse context panel" : "Open context panel"}
            </Button>
          </div>
        </Shell>
      }
      panel={
        <SidePanel title="Context shell" meta="Collapsible right panel" wide={panelWide} onToggleWide={() => setPanelWide((w) => !w)} onClose={() => setPanelOpen(false)}>
          <Shell name="Context shell" note="Run / Context / Code go here" />
        </SidePanel>
      }
    />
  );
}
