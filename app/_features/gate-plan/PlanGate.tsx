"use client";

import { useRef, useState } from "react";
import { toast } from "sonner";
import { EmptyState } from "@/components/patterns";
import { DecisionCard } from "@/components/patterns/DecisionCard";
import { Plan, PromptInput, Sources, Thread, type ThreadMessage } from "@/components/ai-elements";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { text } from "@/lib/ui-tokens";
import type { Run } from "@/app/_sample/api";
import { useWorkspace } from "../frame/workspace-context";

// C2 Plan approval (gate 2). Task P1-C. Shown for status: awaiting-plan.
// The person approves, asks for changes in a short conversation (a limited number of rounds), or
// rejects. A change request goes through the journey: AAVA revises the plan (a running view), then
// the revised plan comes back here with the thread kept. Reject is local (sample data, nothing is sent).
type Decision = "waiting" | "approved" | "rejected";

export function PlanGate({ run }: { run: Run }) {
  const ws = useWorkspace();
  const max = run.refinement?.max ?? ws.maxChanges;
  const used = run.refinement?.n ?? 0;
  const [decision, setDecision] = useState<Decision>("waiting");
  const [confirmReject, setConfirmReject] = useState(false);
  const composer = useRef<HTMLDivElement>(null);
  const plan = run.plan ?? [];
  const messages: ThreadMessage[] = run.messages.map((m) => ({ id: m.id, role: m.role, text: m.text, time: m.time }));

  const limitReached = used >= max;

  const ask = (changes: string) => {
    if (!changes.trim() || limitReached) return;
    ws.requestChanges("plan", changes);
    toast("Changes sent. AAVA is revising the plan.");
  };

  const focusComposer = () => composer.current?.querySelector("textarea")?.focus();

  if (plan.length === 0) {
    return <EmptyState title="There is no plan to review yet" description="AAVA will ask for your approval here as soon as the plan is ready." />;
  }

  const resolved =
    decision === "approved"
      ? { title: "You approved the plan", note: "AAVA continues with the next step. You can undo this until it starts.", onUndo: () => setDecision("waiting") }
      : decision === "rejected"
        ? { title: "You rejected the plan", note: "The run is stopped at the plan. The branch is kept and no pull request is created.", onUndo: () => setDecision("waiting") }
        : undefined;

  return (
    <div className="flex flex-col gap-4">
      <DecisionCard
        label="AAVA needs your approval"
        question="Approve this plan?"
        why="The next step changes your code. Nothing is written until you approve."
        waitingSince={run.waitingSince}
        resolved={resolved}
        actions={[
          { label: "Approve plan", onClick: () => { ws.advance(); toast("Plan approved. AAVA is writing the code."); } },
          { label: "Ask for changes", variant: "outline", onClick: focusComposer },
          { label: "Reject", variant: "outline", onClick: () => setConfirmReject(true) },
        ]}
      >
        <div className="flex flex-col gap-4">
          {run.changedSince && (
            <Alert role="status">
              <AlertTitle>I revised the plan with your note</AlertTitle>
              <AlertDescription>Marked in the list below: {run.changedSince.join(", ")}.</AlertDescription>
            </Alert>
          )}
          <Plan
            title="Proposed plan"
            steps={plan.map((s) => ({ title: `${s.changed ? "New or changed: " : ""}${s.name}${s.hitl ? " (you review this)" : ""}`, status: "pending" as const }))}
          />
          <section className="flex flex-col gap-2" aria-label="Sources">
            <h3 className={text.groupTitle}>What the plan is based on</h3>
            <Sources sources={run.sources} />
          </section>
        </div>
      </DecisionCard>

      {decision === "waiting" && (
        <section className="flex flex-col gap-3" aria-label="Changes to the plan">
          <div className="flex items-center justify-between gap-2">
            <h3 className={text.groupTitle}>Ask for changes</h3>
            <Badge variant={limitReached ? "destructive" : "secondary"}>
              {Math.min(used, max)} of {max} changes used
            </Badge>
          </div>
          <Thread messages={messages} className="max-h-80" empty="No changes asked for yet." />
          {limitReached ? (
            <Alert role="status">
              <AlertTitle>You have used all {max} changes</AlertTitle>
              <AlertDescription>Approve the plan as it is, or reject it and start again with more detail on the story.</AlertDescription>
            </Alert>
          ) : (
            <div ref={composer}>
              <PromptInput
                label="What should change in the plan?"
                placeholder="For example: also add a test for the tablet width"
                allowAttachments={false}
                note={`${max - used} ${max - used === 1 ? "change" : "changes"} left`}
                onSubmit={(msg) => ask(msg.text)}
              />
            </div>
          )}
        </section>
      )}

      <AlertDialog open={confirmReject} onOpenChange={setConfirmReject}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Reject this plan?</AlertDialogTitle>
            <AlertDialogDescription>The run stops at the plan. The branch is kept and no pull request is created. You can undo this right after.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Keep reviewing</AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              onClick={() => {
                setConfirmReject(false);
                setDecision("rejected");
              }}
            >
              Reject plan
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
