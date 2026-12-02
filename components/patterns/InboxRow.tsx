"use client";

import type { ReactNode } from "react";
import { ArrowDownIcon, ArrowUpIcon, CircleCheckIcon, CircleHelpIcon, EyeIcon, LockIcon, MessageCircleIcon, ShieldCheckIcon, TicketIcon, UserIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Item, ItemActions, ItemContent, ItemDescription, ItemMedia, ItemTitle } from "@/components/ui/item";
import { ProgressRing } from "@/components/ui/progress-ring";

// Pattern: InboxRow — one row of the inbox/list panel. The `status` picks the icon and the small
// type label so every row of the same kind looks identical:
//   access   "Grant access"   question  "Decide"    approval "Approve"   reply "Reply"
//   review   "Review"         running   ring + "Running"   queued  position number   done "Done"
// Put rows inside an <ItemGroup>.
export type InboxStatus = "access" | "question" | "approval" | "reply" | "review" | "running" | "queued" | "done";
export type InboxSource = "chat" | "ticket";

const presets: Record<Exclude<InboxStatus, "running" | "queued">, { label: string; icon: ReactNode }> = {
  access: { label: "Grant access", icon: <LockIcon /> },
  question: { label: "Decide", icon: <CircleHelpIcon /> },
  approval: { label: "Approve", icon: <ShieldCheckIcon /> },
  reply: { label: "Reply", icon: <MessageCircleIcon /> },
  review: { label: "Review", icon: <EyeIcon /> },
  done: { label: "Done", icon: <CircleCheckIcon /> },
};

export interface InboxRowProps {
  status: InboxStatus;
  title: string;
  /** What is happening / what is being asked. */
  meta?: string;
  /** Source line, e.g. "PAY-1423 · Jira · waiting 3 min". */
  source?: string;
  /** Icon in front of the source line. Default: ticket. */
  sourceKind?: InboxSource;
  /** Right-aligned text, e.g. "2 h" or "9:40". */
  trail?: string;
  /** Show the "new" dot. */
  isNew?: boolean;
  selected?: boolean;
  onSelect?: () => void;
  /** running: 0–100 for the ring. */
  progress?: number;
  /** queued: position in the queue (1-based). */
  position?: number;
  /** queued: show move up / down buttons. */
  onMoveUp?: () => void;
  onMoveDown?: () => void;
  first?: boolean;
  last?: boolean;
}

export function InboxRow({
  status,
  title,
  meta,
  source,
  sourceKind = "ticket",
  trail,
  isNew,
  selected,
  onSelect,
  progress = 0,
  position,
  onMoveUp,
  onMoveDown,
  first,
  last,
}: InboxRowProps) {
  const label = status === "running" ? "Running" : status === "queued" ? "Queued" : presets[status].label;
  const media =
    status === "running" ? (
      <ProgressRing value={progress} size="sm" label={`${Math.round(progress)} percent done`} />
    ) : status === "queued" ? (
      <span className="text-xs font-bold text-muted-foreground" aria-label={`Position ${position ?? "?"} in the queue`}>
        {position ?? "–"}
      </span>
    ) : (
      presets[status].icon
    );

  return (
    <div className="flex items-center gap-1">
      <Item
        variant={selected ? "muted" : "default"}
        className="min-w-0 flex-1 items-start text-left"
        render={<button type="button" onClick={onSelect} aria-current={selected ? "true" : undefined} />}
      >
        <ItemMedia variant="icon">{media}</ItemMedia>
        <ItemContent>
          <p className="text-xs font-semibold italic text-muted-foreground">{label}</p>
          <ItemTitle>{title}</ItemTitle>
          {meta && <ItemDescription>{meta}</ItemDescription>}
          {source && (
            <span className="flex items-center gap-1.5 text-xs text-muted-foreground [&_svg]:size-3.5">
              {sourceKind === "chat" ? <UserIcon /> : <TicketIcon />} {source}
            </span>
          )}
        </ItemContent>
        {(trail || isNew) && (
          <ItemActions className="flex items-center gap-2 text-xs text-muted-foreground">
            {trail && <span>{trail}</span>}
            {isNew && <span role="img" aria-label="New" className="size-2 rounded-full bg-primary" />}
          </ItemActions>
        )}
      </Item>
      {(onMoveUp || onMoveDown) && (
        <div className="flex shrink-0 flex-col">
          <Button variant="ghost" size="icon-sm" aria-label={`Move ${title} up`} disabled={first} onClick={onMoveUp}>
            <ArrowUpIcon />
          </Button>
          <Button variant="ghost" size="icon-sm" aria-label={`Move ${title} down`} disabled={last} onClick={onMoveDown}>
            <ArrowDownIcon />
          </Button>
        </div>
      )}
    </div>
  );
}
