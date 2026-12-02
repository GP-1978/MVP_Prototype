"use client";

import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { text } from "@/lib/ui-tokens";

// Pattern: RunCard — what a running (or queued) item shows in its detail: what the agent is doing
// right now, a progress bar (indeterminate when `percent` is not given), the controls, and a link
// to the full step list. Put RunControls or any buttons in `actions`.
export interface RunCardProps {
  /** Small label above, e.g. "Running" or "Queued". */
  eyebrow?: string;
  /** What is happening now, e.g. "Writing tests · 7 of 8 pass". */
  now: string;
  /** 0–100. Omit for an indeterminate bar. */
  percent?: number;
  /** Small supporting text, e.g. "Started 18 min ago". */
  detail?: string;
  actions?: ReactNode;
  /** Shows a "See every step" link that calls this. */
  onSeeSteps?: () => void;
}

export function RunCard({ eyebrow = "Running", now, percent, detail, actions, onSeeSteps }: RunCardProps) {
  return (
    <Card>
      <CardContent className="flex flex-col gap-3">
        <p className={text.eyebrow}>{eyebrow}</p>
        <p className="font-semibold">{now}</p>
        <Progress value={percent ?? null} aria-label={now} />
        {detail && <p className={text.caption}>{detail}</p>}
        {(actions || onSeeSteps) && (
          <div className="flex flex-wrap items-center gap-2">
            {actions}
            {onSeeSteps && (
              <Button variant="link" className="h-auto p-0" onClick={onSeeSteps}>
                See every step
              </Button>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
