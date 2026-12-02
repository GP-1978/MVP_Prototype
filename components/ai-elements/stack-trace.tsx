import { TriangleAlertIcon } from "lucide-react";
import { CodeBlock, CodeBlockContent, CodeBlockLine } from "@/components/ui/code-block";
import { Trace, TraceCollapsible, TraceCollapsibleContent, TraceCollapsibleTrigger, TraceIcon, TraceLine, TraceTitle } from "@/components/ui/trace";

// AI Element: StackTrace — a failed tool call or build step with its stack frames, for the
// escalation gate. The first frame in your own code is highlighted. Built on Trace + CodeBlock per
// https://ui.shadcn.com/docs/ai-elements/base/stack-trace
export interface StackFrame {
  fn: string;
  file: string;
  line: number;
  column?: number;
  /** A library or runtime frame (not your code). */
  internal?: boolean;
}

export interface StackTraceProps {
  /** Error type, e.g. "TypeError" or "BuildError". */
  error: string;
  message: string;
  frames: StackFrame[];
  defaultOpen?: boolean;
}

export function StackTrace({ error, message, frames, defaultOpen = true }: StackTraceProps) {
  const firstOwn = frames.findIndex((f) => !f.internal);
  return (
    <Trace>
      <TraceCollapsible defaultOpen={defaultOpen}>
        <TraceCollapsibleTrigger>
          <TraceLine status="error">
            <TraceIcon>
              <TriangleAlertIcon />
            </TraceIcon>
            <TraceTitle>
              {error}: {message}
            </TraceTitle>
          </TraceLine>
        </TraceCollapsibleTrigger>
        <TraceCollapsibleContent>
          <CodeBlock size="sm">
            <CodeBlockContent wrap className="max-h-64">
              {frames.map((f, i) => (
                <CodeBlockLine key={`${f.file}-${f.line}-${i}`} variant={i === firstOwn ? "highlighted" : "default"}>
                  {`at ${f.fn} (${f.file}:${f.line}${f.column ? `:${f.column}` : ""})${f.internal ? " [internal]" : ""}`}
                </CodeBlockLine>
              ))}
            </CodeBlockContent>
          </CodeBlock>
        </TraceCollapsibleContent>
      </TraceCollapsible>
    </Trace>
  );
}
