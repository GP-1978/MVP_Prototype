"use client";

import { CheckIcon, TriangleAlertIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { DecisionCard, FieldList } from "@/components/patterns";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { text } from "@/lib/ui-tokens";
import type { Run } from "@/app/_sample/api";
import { useWorkspace } from "../frame/workspace-context";

// C0 Confirm the story (HITL gate 1, PRD step 3). Task P2-B. Shown for status: story-fetched.
// Confirm moves the run on; "Change story ID" goes back to the new run form.
export function StoryGate({ run }: { run: Run }) {
  const ws = useWorkspace();
  const router = useRouter();
  const s = run.story;

  return (
    <DecisionCard
      label="AAVA needs you to confirm the story"
      question="Is this the right story?"
      why="Everything after this step is built on it."
      waitingSince={run.waitingSince}
      actions={[
        {
          label: "Yes, this is the story",
          onClick: () => {
            ws.advance();
            toast(`${s.key} confirmed.`);
          },
        },
        { label: "Change story ID", variant: "outline", onClick: () => router.push("/new") },
      ]}
    >
      <div className="flex flex-col gap-4">
        {s.grounded ? (
          <Badge variant="secondary" className="self-start">
            <CheckIcon /> Grounded on {s.repo}
          </Badge>
        ) : (
          <Alert variant="destructive" role="alert">
            <TriangleAlertIcon />
            <AlertTitle>The repository could not be loaded</AlertTitle>
            <AlertDescription>{s.groundingError ?? "AAVA has no code to work from. Retry before you confirm."}</AlertDescription>
          </Alert>
        )}

        <FieldList
          layout="inline"
          fields={[
            { label: "Story", value: `${s.key} · ${s.title}` },
            { label: "Type", value: s.type },
            { label: "Source", value: s.source },
            { label: "Labels", value: s.labels.length ? <span className="flex flex-wrap gap-1">{s.labels.map((l) => <Badge key={l} variant="secondary">{l}</Badge>)}</span> : "None" },
            { label: "Linked items", value: s.linkedItems },
            { label: "Attachments", value: s.attachments },
          ]}
        />

        <section className="flex flex-col gap-2" aria-label="Acceptance criteria">
          <h3 className={text.groupTitle}>Acceptance criteria</h3>
          {s.acceptanceCriteria.length === 0 ? (
            <p className={text.meta}>None written on the story.</p>
          ) : (
            <ul className="list-disc ps-5 text-sm">
              {s.acceptanceCriteria.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </DecisionCard>
  );
}
