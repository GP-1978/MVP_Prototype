import { ArrowDownIcon, ArrowUpIcon, MinusIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { text } from "@/lib/ui-tokens";
import { cn } from "@/lib/utils";

// Pattern: MetricTile — one number with its label, for run and cost metrics (story-to-PR time,
// tokens, cost per run, first-pass rate ...). The change is shown with an arrow AND text, never by
// colour alone. `good` says whether that direction is an improvement.
export interface MetricDelta {
  /** e.g. "12%" or "−3 min". */
  value: string;
  direction: "up" | "down" | "flat";
  /** Is this direction an improvement? Colours the change; the arrow and text carry the meaning. */
  good?: boolean;
}

export interface MetricTileProps {
  label: string;
  value?: string | number;
  unit?: string;
  /** Small note under the value, e.g. "vs last 5 runs". */
  hint?: string;
  delta?: MetricDelta;
  loading?: boolean;
}

export function MetricTile({ label, value, unit, hint, delta, loading }: MetricTileProps) {
  const Arrow = delta?.direction === "up" ? ArrowUpIcon : delta?.direction === "down" ? ArrowDownIcon : MinusIcon;
  return (
    <Card>
      <CardContent className="flex flex-col gap-1">
        <p className={text.meta}>{label}</p>
        {loading ? (
          <Skeleton className="h-8 w-24" aria-label={`Loading ${label}`} />
        ) : (
          <p className="flex items-baseline gap-1 text-2xl font-semibold tracking-tight">
            {value ?? "—"}
            {unit && value !== undefined && <span className="text-sm font-normal text-muted-foreground">{unit}</span>}
          </p>
        )}
        {(delta || hint) && !loading && (
          <p className="flex flex-wrap items-center gap-x-2 text-xs text-muted-foreground">
            {delta && (
              <span className={cn("inline-flex items-center gap-1 font-medium", delta.good === true && "text-success", delta.good === false && "text-destructive")}>
                <Arrow className="size-3.5" aria-hidden="true" />
                <span>
                  {delta.direction === "up" ? "Up" : delta.direction === "down" ? "Down" : "No change"} {delta.direction !== "flat" && delta.value}
                </span>
              </span>
            )}
            {hint && <span>{hint}</span>}
          </p>
        )}
      </CardContent>
    </Card>
  );
}
