import { BookOpenIcon, FileTextIcon, TriangleAlertIcon } from "lucide-react";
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

// AI Element: Sources — the knowledge-base sources (standards, architecture notes, repo files) an
// answer, plan or PR summary was grounded on. A failed retrieval is shown, never silent.
// Built on Trace per https://ui.shadcn.com/docs/ai-elements/base/sources
export interface Source {
  title: string;
  /** e.g. "Coding standards", "Architecture notes", "Repo file". */
  kind?: string;
  href?: string;
}

export interface SourcesProps {
  sources: Source[];
  /** "error" shows that retrieval failed, with the reason in `error`. */
  status?: "ok" | "error";
  error?: string;
  defaultOpen?: boolean;
}

export function Sources({ sources, status = "ok", error, defaultOpen }: SourcesProps) {
  if (status === "error") {
    return (
      <Trace>
        <TraceLine status="error" role="alert">
          <TraceIcon>
            <TriangleAlertIcon />
          </TraceIcon>
          <TraceTitle>Couldn&apos;t retrieve sources</TraceTitle>
          {error && <TraceDescription>{error}</TraceDescription>}
        </TraceLine>
      </Trace>
    );
  }
  if (sources.length === 0) {
    return (
      <Trace>
        <TraceLine>
          <TraceIcon>
            <BookOpenIcon />
          </TraceIcon>
          <TraceTitle>No sources used</TraceTitle>
        </TraceLine>
      </Trace>
    );
  }
  return (
    <Trace>
      <TraceCollapsible defaultOpen={defaultOpen}>
        <TraceCollapsibleTrigger>
          <TraceLine>
            <TraceIcon>
              <BookOpenIcon />
            </TraceIcon>
            <TraceTitle>
              Used {sources.length} source{sources.length === 1 ? "" : "s"}
            </TraceTitle>
          </TraceLine>
        </TraceCollapsibleTrigger>
        <TraceCollapsibleContent>
          <Trace>
            {sources.map((s) => {
              const line = (
                <TraceLine>
                  <TraceIcon>
                    <FileTextIcon />
                  </TraceIcon>
                  <TraceTitle>{s.title}</TraceTitle>
                  {s.kind && <TraceDescription>{s.kind}</TraceDescription>}
                </TraceLine>
              );
              return s.href ? (
                <a key={s.title} href={s.href} target="_blank" rel="noreferrer" className="rounded-md focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none">
                  {line}
                </a>
              ) : (
                <div key={s.title}>{line}</div>
              );
            })}
          </Trace>
        </TraceCollapsibleContent>
      </TraceCollapsible>
    </Trace>
  );
}
