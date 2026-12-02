"use client";

import type { KeyboardEvent, ReactNode } from "react";
import { CheckIcon, ShieldCheckIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { text } from "@/lib/ui-tokens";
import { cn } from "@/lib/utils";

// Pattern: ProcessMatchCard — one ranked match of an agentic process for a story: name, why it
// matched (rationale), its steps with the human-approval gates marked, and tags (tech stack, size).
// Put several inside <ProcessMatchList>; exactly one can be selected (radio group).
export interface ProcessStep {
  name: string;
  /** This step pauses for a human decision. */
  hitl?: boolean;
}

export interface ProcessMatchCardProps {
  name: string;
  rationale: string;
  steps: ProcessStep[];
  tags?: string[];
  /** 1-based rank among the matches. */
  rank?: number;
  /** Highlights the top match. */
  best?: boolean;
  selected?: boolean;
  onSelect?: () => void;
}

export function ProcessMatchCard({ name, rationale, steps, tags, rank, best, selected, onSelect }: ProcessMatchCardProps) {
  const gates = steps.filter((s) => s.hitl).length;
  return (
    <button
      type="button"
      role="radio"
      aria-checked={Boolean(selected)}
      onClick={onSelect}
      className={cn(
        "flex w-full flex-col gap-3 rounded-lg border bg-card p-4 text-left text-card-foreground transition-colors outline-none",
        "hover:bg-muted/50 focus-visible:ring-3 focus-visible:ring-ring/50",
        selected ? "border-primary ring-1 ring-primary" : "border-border",
      )}
    >
      <span className="flex items-start gap-3">
        {rank !== undefined && (
          <span aria-hidden="true" className="flex size-6 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-semibold">
            {rank}
          </span>
        )}
        <span className="flex min-w-0 flex-1 flex-col gap-1">
          <span className="flex flex-wrap items-center gap-2">
            <span className={text.itemTitle}>{name}</span>
            {best && <Badge>Best match</Badge>}
            {gates > 0 && (
              <Badge variant="outline">
                <ShieldCheckIcon /> {gates} approval gate{gates === 1 ? "" : "s"}
              </Badge>
            )}
          </span>
          <span className={text.meta}>{rationale}</span>
        </span>
        <span
          aria-hidden="true"
          className={cn("flex size-5 shrink-0 items-center justify-center rounded-full border", selected ? "border-primary bg-primary text-primary-foreground" : "border-input")}
        >
          {selected && <CheckIcon className="size-3.5" />}
        </span>
      </span>
      <ol className="flex flex-wrap gap-x-2 gap-y-1 text-sm">
        {steps.map((s, i) => (
          <li key={s.name} className="flex items-center gap-2">
            <span className={cn("inline-flex items-center gap-1", s.hitl ? "font-medium" : "text-muted-foreground")}>
              {s.hitl && <ShieldCheckIcon className="size-3.5" aria-label="Needs your approval" />}
              {s.name}
            </span>
            {i < steps.length - 1 && <span aria-hidden="true" className="text-muted-foreground">→</span>}
          </li>
        ))}
      </ol>
      {tags && tags.length > 0 && (
        <span className="flex flex-wrap gap-1">
          {tags.map((t) => (
            <Badge key={t} variant="secondary">
              {t}
            </Badge>
          ))}
        </span>
      )}
    </button>
  );
}

export function ProcessMatchList({ label = "Matching processes", children }: { label?: string; children: ReactNode }) {
  // Radio-group keyboard: arrow keys move to the next / previous match and select it.
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const keys = ["ArrowDown", "ArrowRight", "ArrowUp", "ArrowLeft"];
    if (!keys.includes(e.key)) return;
    const radios = Array.from(e.currentTarget.querySelectorAll<HTMLButtonElement>('[role="radio"]'));
    const i = radios.indexOf(document.activeElement as HTMLButtonElement);
    if (i === -1) return;
    e.preventDefault();
    const next = radios[(i + (e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : -1) + radios.length) % radios.length];
    next.focus();
    next.click();
  };
  return (
    <div role="radiogroup" aria-label={label} onKeyDown={onKeyDown} className="flex flex-col gap-3">
      {children}
    </div>
  );
}
