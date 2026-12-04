"use client";

import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { EmptyState } from "@/components/patterns";
import { DecisionCard } from "@/components/patterns/DecisionCard";
import { Plan, Sources, Thread, type ThreadMessage } from "@/components/ai-elements";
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
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";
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
  const [asking, setAsking] = useState(false);
  const [feedback, setFeedback] = useState("");
  const root = useRef<HTMLDivElement>(null);
  const wasAsking = useRef(false);

  // "Ask for changes" opens the form inside the plan card, in place of the buttons: move focus into it,
  // and back to the button when the person cancels.
  useEffect(() => {
    if (asking) {
      root.current?.querySelector<HTMLTextAreaElement>("#plan-feedback")?.focus();
    } else if (wasAsking.current) {
      [...(root.current?.querySelectorAll("button") ?? [])].find((b) => b.textContent?.trim() === "Ask for changes")?.focus();
    }
    wasAsking.current = asking;
  }, [asking]);
  const plan = run.plan ?? [];
  const messages: ThreadMessage[] = run.messages.map((m) => ({ id: m.id, role: m.role, text: m.text, time: m.time }));

  const limitReached = used >= max;

  const ask = (changes: string) => {
    if (!changes.trim() || limitReached) return;
    ws.requestChanges("plan", changes);
    toast("Changes sent. AAVA is revising the plan.");
  };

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
    <div ref={root} className="flex flex-col gap-4">
      <DecisionCard
        label="AAVA needs your approval"
        question="Approve this plan?"
        why="The next step changes your code. Nothing is written until you approve."
        waitingSince={run.waitingSince}
        resolved={resolved}
        actions={
          asking && decision === "waiting"
            ? undefined
            : [
                { label: "Approve plan", onClick: () => { ws.advance(); toast("Plan approved. AAVA is writing the code."); } },
                ...(limitReached ? [] : [{ label: "Ask for changes", variant: "outline" as const, onClick: () => setAsking(true) }]),
                { label: "Reject", variant: "outline" as const, onClick: () => setConfirmReject(true) },
              ]
        }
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

          {decision === "waiting" && (used > 0 || limitReached) && (
            <section className="flex flex-col gap-3" aria-label="Changes to the plan">
              <div className="flex items-center justify-between gap-2">
                <h3 className={text.groupTitle}>Your changes so far</h3>
                <Badge variant={limitReached ? "destructive" : "secondary"}>
                  {used} of {max} changes used
                </Badge>
              </div>
              <Thread messages={messages} className="max-h-80" empty="No changes asked for yet." />
              {limitReached && (
                <Alert role="status">
                  <AlertTitle>You have used all {max} changes</AlertTitle>
                  <AlertDescription>Approve the plan as it is, or reject it and start again with more detail on the story.</AlertDescription>
                </Alert>
              )}
            </section>
          )}

          {asking && decision === "waiting" && !limitReached && (
            <form
              className="flex flex-col gap-3 rounded-lg border bg-background p-4"
              onSubmit={(e) => {
                e.preventDefault();
                if (!feedback.trim()) return;
                ask(feedback);
              }}
            >
              <Field>
                <FieldLabel htmlFor="plan-feedback">
                  What should change in the plan? ({max - used} {max - used === 1 ? "change" : "changes"} left)
                </FieldLabel>
                <Textarea id="plan-feedback" value={feedback} onChange={(e) => setFeedback(e.target.value)} placeholder="For example: also add a test for the tablet width" />
              </Field>
              <div className="flex gap-2">
                <Button type="submit" disabled={!feedback.trim()}>
                  Send to AAVA
                </Button>
                <Button type="button" variant="outline" onClick={() => setAsking(false)}>
                  Cancel
                </Button>
              </div>
            </form>
          )}
        </div>
      </DecisionCard>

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
