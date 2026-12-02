import type { ReactNode } from "react";
import { text } from "@/lib/ui-tokens";

// Pattern: SectionHeader — the heading over a group of rows, e.g. "Waiting on you" with the hint
// "blockers first, then longest waiting" and an optional action. Use it instead of ad-hoc headings
// so every list and panel groups content the same way.
export interface SectionHeaderProps {
  title: string;
  /** Short supporting text on the right, e.g. "blockers first". */
  hint?: string;
  /** e.g. a "View all" link button. */
  action?: ReactNode;
  /** Heading level. Default 2. */
  level?: 2 | 3;
}

export function SectionHeader({ title, hint, action, level = 2 }: SectionHeaderProps) {
  const Heading = level === 2 ? "h2" : "h3";
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
      <Heading className={text.groupTitle}>{title}</Heading>
      {hint && <span className={text.caption}>{hint}</span>}
      {action}
    </div>
  );
}
