import type { ReactNode } from "react";
import { FieldList } from "@/components/patterns";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import type { Run } from "@/app/_sample/api";
import { text } from "@/lib/ui-tokens";

// PHASE 0 placeholder. Every screen starts as one of these, already wired into its route.
// To build your task: replace the placeholder inside YOUR task folder only. Do not edit shared files
// (frame/, _sample/, the route files); if you need something changed there, ask the Phase 0 owner.
export function Placeholder({ task, title, folder, builds, children }: { task: string; title: string; folder: string; builds: string[]; children?: ReactNode }) {
  return (
    <Card className="border-dashed">
      <CardContent className="flex flex-col gap-3">
        <div>
          <Badge variant="outline">To build · {task}</Badge>
        </div>
        <h2 className={text.sectionTitle}>{title}</h2>
        <p className={text.meta}>
          This file belongs to <code>{folder}</code>. Replace it with the real screen.
        </p>
        {builds.length > 0 && (
          <ul className="list-disc ps-5 text-sm">
            {builds.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        )}
        {children}
      </CardContent>
    </Card>
  );
}

/** Shows that the data layer reaches the screen. Delete it when you build the real screen. */
export function RunFacts({ run }: { run: Run }) {
  return (
    <FieldList
      layout="inline"
      fields={[
        { label: "Run", value: run.id },
        { label: "Story", value: `${run.story.key} · ${run.story.title}` },
        { label: "Status", value: run.status },
        { label: "Process", value: run.process?.name ?? "Not chosen yet" },
      ]}
    />
  );
}
