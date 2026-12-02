import { CircleCheckIcon, CircleDotIcon, CircleIcon, CircleXIcon } from "lucide-react";
import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceDescription,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@/components/ui/trace";

// AI Element: RunTimeline — every step of an agent run, with its time, a short note and
// expandable evidence ("what it read / found / changed"). Use where the plain `Plan` summary
// is not enough (the run panel, audit view). Built on Trace.
export type RunStepStatus = "done" | "current" | "todo" | "error";

export interface RunStep {
  name: string;
  status: RunStepStatus;
  /** Short note under/next to the name, e.g. "Waiting for your answer". */
  note?: string;
  /** e.g. "0:42" or "now". */
  time?: string;
  /** Expandable evidence bullets. */
  evidence?: string[];
}

const icons = {
  done: <CircleCheckIcon />,
  current: <CircleDotIcon />,
  todo: <CircleIcon />,
  error: <CircleXIcon />,
};

function Line({ step }: { step: RunStep }) {
  const status = step.status === "current" ? "running" : step.status === "todo" ? "pending" : step.status === "error" ? "error" : undefined;
  return (
    <TraceLine status={status}>
      <TraceIcon>{icons[step.status]}</TraceIcon>
      <TraceTitle>{step.name}</TraceTitle>
      {(step.note || step.time) && <TraceDescription>{[step.note, step.time].filter(Boolean).join(" · ")}</TraceDescription>}
    </TraceLine>
  );
}

export function RunTimeline({ steps }: { steps: RunStep[] }) {
  return (
    <Trace>
      {steps.map((step) =>
        step.evidence && step.evidence.length > 0 ? (
          <TraceCollapsible key={step.name} defaultOpen={step.status === "current" || step.status === "error"}>
            <TraceCollapsibleTrigger>
              <Line step={step} />
            </TraceCollapsibleTrigger>
            <TraceCollapsibleContent>
              <ul className="ms-6 flex list-disc flex-col gap-1 ps-4 text-sm text-muted-foreground">
                {step.evidence.map((e) => (
                  <li key={e}>{e}</li>
                ))}
              </ul>
            </TraceCollapsibleContent>
          </TraceCollapsible>
        ) : (
          <Line key={step.name} step={step} />
        ),
      )}
    </Trace>
  );
}
