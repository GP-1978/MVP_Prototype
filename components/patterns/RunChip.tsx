"use client";

import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { ProgressRing } from "@/components/ui/progress-ring";

// Pattern: RunChip — the pill in a detail header that shows run progress ("Step 4 of 7", with a
// ring) or opens a panel ("Code · 1 file", with an icon). It is a toggle: when `pressed` the
// matching panel is open, and the chip is filled.
export interface RunChipProps {
  label: string;
  /** 0–100. Shows a progress ring in front of the label. */
  progress?: number;
  /** Icon in front of the label when there is no ring. */
  icon?: ReactNode;
  /** The panel this chip controls is open. */
  pressed?: boolean;
  onClick?: () => void;
}

export function RunChip({ label, progress, icon, pressed, onClick }: RunChipProps) {
  return (
    <Button variant={pressed ? "default" : "outline"} className="rounded-full" aria-pressed={Boolean(pressed)} onClick={onClick}>
      {progress !== undefined ? <ProgressRing value={progress} size="sm" aria-hidden="true" className="text-current" /> : icon}
      {label}
    </Button>
  );
}
