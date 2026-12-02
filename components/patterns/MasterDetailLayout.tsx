"use client";

import type { ReactNode } from "react";
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable";
import { useIsMobile } from "@/hooks/use-mobile";

// Pattern: MasterDetailLayout — three cells: list | detail | collapsible context panel.
// Structure only: pass any content into the three slots. Wrap in <AppShell padded={false}>
// (or use WorkspaceLayout, which adds the sidebar). The context panel is always a cell of the
// layout, never a drawer.
//
// Responsive:
//   >= 768px  list | detail | context panel side by side, all resizable; the panel collapses
//             when `panelOpen` is false
//   < 768px   one cell at a time: list, detail (`showDetail`), or the context panel
//             (`panelOpen`) full-screen
export interface MasterDetailLayoutProps {
  list: ReactNode;
  detail: ReactNode;
  /** Right context cell. */
  panel?: ReactNode;
  panelOpen?: boolean;
  /** Kept for API compatibility; the panel's own close button should call your state setter. */
  onPanelOpenChange?: (open: boolean) => void;
  /** Makes the context cell wider (about 42% of the width instead of 28%). Ignored on phones. */
  panelWide?: boolean;
  /** Phones: true shows the detail, false shows the list. Ignored on larger screens. */
  showDetail?: boolean;
  /** Reserved for assistive labelling of the panel cell. */
  panelLabel?: string;
}

export function MasterDetailLayout({ list, detail, panel, panelOpen = false, panelWide = false, showDetail = false, panelLabel = "Context" }: MasterDetailLayoutProps) {
  const isMobile = useIsMobile();
  const withPanel = Boolean(panel && panelOpen);

  if (isMobile) {
    return (
      <div className="min-h-0 flex-1 overflow-y-auto" role="region" aria-label={withPanel ? panelLabel : undefined}>
        {withPanel ? panel : showDetail ? detail : list}
      </div>
    );
  }

  return (
    <ResizablePanelGroup key={withPanel ? (panelWide ? "three-wide" : "three") : "two"} orientation="horizontal" className="min-h-0 flex-1">
      <ResizablePanel id="list" defaultSize={withPanel ? (panelWide ? "24%" : "28%") : "34%"} minSize="20%" maxSize="45%">
        <div className="h-full overflow-y-auto">{list}</div>
      </ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel id="detail" defaultSize={withPanel ? (panelWide ? "34%" : "44%") : "66%"} minSize="28%">
        <div className="h-full overflow-y-auto">{detail}</div>
      </ResizablePanel>
      {withPanel && (
        <>
          <ResizableHandle withHandle />
          <ResizablePanel id="panel" defaultSize={panelWide ? "42%" : "28%"} minSize="20%" maxSize="55%">
            <div role="region" aria-label={panelLabel} className="h-full">
              {panel}
            </div>
          </ResizablePanel>
        </>
      )}
    </ResizablePanelGroup>
  );
}
