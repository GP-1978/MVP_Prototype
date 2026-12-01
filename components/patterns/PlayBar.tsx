"use client";

import { CheckIcon, ChevronLeftIcon, ChevronRightIcon, PlayIcon, XIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";

// Pattern: PlayBar — step through everything waiting on you, one item at a time.
// `position` is 1-based. The parent decides which item is shown for the current position.
export interface PlayBarProps {
  position: number;
  total: number;
  onPrevious: () => void;
  onNext: () => void;
  onExit: () => void;
  /** Mark the current item as handled (shows "Done"). */
  done?: boolean;
}

export function PlayBar({ position, total, onPrevious, onNext, onExit, done }: PlayBarProps) {
  return (
    <div
      role="region"
      aria-label="Play mode"
      className="flex flex-wrap items-center gap-2 rounded-lg border bg-card px-3 py-2 text-sm"
    >
      <span className="inline-flex items-center gap-1.5 font-semibold">
        <PlayIcon className="size-4" /> Play
      </span>
      <span className="text-muted-foreground">
        {position} of {total}
      </span>
      {done && (
        <Badge variant="secondary">
          <CheckIcon /> Done
        </Badge>
      )}
      <div className="flex-1" />
      <ButtonGroup>
        <Button variant="outline" size="sm" onClick={onPrevious} disabled={position <= 1}>
          <ChevronLeftIcon /> Previous
        </Button>
        <Button variant="outline" size="sm" onClick={onNext} disabled={position >= total}>
          Next <ChevronRightIcon />
        </Button>
      </ButtonGroup>
      <Button variant="ghost" size="icon-sm" aria-label="Exit play mode" onClick={onExit}>
        <XIcon />
      </Button>
    </div>
  );
}
