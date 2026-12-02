"use client";

import type { ReactNode } from "react";
import { Maximize2Icon, Minimize2Icon, XIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { text } from "@/lib/ui-tokens";

// Pattern: SidePanel — the right-hand collapsible context pane.
// Header (eyebrow, title, meta) with close and optional widen, then content.
// Content is either `children` (any content) or `tabs` (tabs across the top: Run / Context / Code ...).
// Use it as the `panel` of MasterDetailLayout / WorkspaceLayout.
export interface SidePanelTab {
  value: string;
  label: string;
  content: ReactNode;
}

export interface SidePanelProps {
  eyebrow?: string;
  title: string;
  meta?: string;
  /** Optional tabs. Omit to render `children` instead. */
  tabs?: SidePanelTab[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  children?: ReactNode;
  onClose: () => void;
  wide?: boolean;
  onToggleWide?: () => void;
}

function Header({ eyebrow, title, meta, onClose, wide, onToggleWide }: Pick<SidePanelProps, "eyebrow" | "title" | "meta" | "onClose" | "wide" | "onToggleWide">) {
  return (
    <div className="flex items-start justify-between gap-2 px-4 pb-3 pt-3">
      <div className="min-w-0">
        {eyebrow && <p className={text.eyebrow}>{eyebrow}</p>}
        <h2 className={`truncate ${text.sectionTitle}`}>{title}</h2>
        {meta && <p className="text-sm text-muted-foreground">{meta}</p>}
      </div>
      <div className="flex shrink-0">
        {onToggleWide && (
          <Button variant="ghost" size="icon-sm" aria-label={wide ? "Make panel narrower" : "Make panel wider"} onClick={onToggleWide}>
            {wide ? <Minimize2Icon /> : <Maximize2Icon />}
          </Button>
        )}
        <Button variant="ghost" size="icon-sm" aria-label="Close panel" onClick={onClose}>
          <XIcon />
        </Button>
      </div>
    </div>
  );
}

export function SidePanel({ eyebrow, title, meta, tabs, value, defaultValue, onValueChange, children, onClose, wide, onToggleWide }: SidePanelProps) {
  const header = <Header eyebrow={eyebrow} title={title} meta={meta} onClose={onClose} wide={wide} onToggleWide={onToggleWide} />;

  if (!tabs) {
    return (
      <div className="flex h-full min-h-0 flex-col">
        {header}
        <div className="min-h-0 flex-1 overflow-y-auto px-4 pb-4">{children}</div>
      </div>
    );
  }

  return (
    <Tabs
      value={value}
      defaultValue={value === undefined ? (defaultValue ?? tabs[0]?.value) : undefined}
      onValueChange={(v) => onValueChange?.(String(v))}
      className="flex h-full min-h-0 flex-col gap-0"
    >
      <div className="p-3 pb-0">
        <TabsList className="w-full">
          {tabs.map((t) => (
            <TabsTrigger key={t.value} value={t.value}>
              {t.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </div>
      {header}
      <div className="min-h-0 flex-1 overflow-y-auto px-4 pb-4">
        {tabs.map((t) => (
          <TabsContent key={t.value} value={t.value}>
            {t.content}
          </TabsContent>
        ))}
      </div>
    </Tabs>
  );
}
