import type { ReactNode } from "react";
import { CircleCheckIcon, CircleDotIcon, CircleIcon, CircleXIcon, RouteIcon } from "lucide-react";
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

// AI Element: Plan — the steps an agent plans to take, and how far it has got.
// Built on Trace per https://ui.shadcn.com/docs/ai-elements/base/plan
export type StepStatus = "done" | "running" | "pending" | "error";
export interface PlanStep {
  title: string;
  status: StepStatus;
}

const icons: Record<StepStatus, ReactNode> = {
  done: <CircleCheckIcon />,
  running: <CircleDotIcon />,
  pending: <CircleIcon />,
  error: <CircleXIcon />,
};

export function Plan({ title, steps, defaultOpen = true }: { title: string; steps: PlanStep[]; defaultOpen?: boolean }) {
  const done = steps.filter((s) => s.status === "done").length;
  const running = steps.some((s) => s.status === "running");
  const failed = steps.some((s) => s.status === "error");
  return (
    <Trace>
      <TraceCollapsible defaultOpen={defaultOpen}>
        <TraceCollapsibleTrigger>
          <TraceLine status={failed ? "error" : running ? "running" : undefined}>
            <TraceIcon>
              <RouteIcon />
            </TraceIcon>
            <TraceTitle>{title}</TraceTitle>
            <TraceDescription>
              {done} of {steps.length} done
            </TraceDescription>
          </TraceLine>
        </TraceCollapsibleTrigger>
        <TraceCollapsibleContent>
          <Trace>
            {steps.map((s) => (
              <TraceLine
                key={s.title}
                status={s.status === "running" ? "running" : s.status === "pending" ? "pending" : s.status === "error" ? "error" : undefined}
              >
                <TraceIcon>{icons[s.status]}</TraceIcon>
                <TraceTitle>{s.title}</TraceTitle>
              </TraceLine>
            ))}
          </Trace>
        </TraceCollapsibleContent>
      </TraceCollapsible>
    </Trace>
  );
}
