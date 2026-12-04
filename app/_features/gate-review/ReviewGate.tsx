"use client";

import { useEffect, useRef, useState } from "react";
import { CircleAlertIcon, ShieldAlertIcon, TriangleAlertIcon } from "lucide-react";
import { toast } from "sonner";
import { DecisionCard, EmptyState, PreviewFrame } from "@/components/patterns";
import { DiffView, TestResults, Terminal, Thread, type ThreadMessage } from "@/components/ai-elements";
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { text } from "@/lib/ui-tokens";
import type { Run } from "@/app/_sample/api";
import { useWorkspace } from "../frame/workspace-context";

// C3 Code review (gate 3). Task P1-D. Shown for status: awaiting-review.
// Review the change in four tabs, then approve (opens the pull request), ask for changes, or stop.
// A blocked guardrail removes "Approve": it cannot be approved. "Ask for changes" goes through the
// journey: AAVA revises the same branch (a running view), then the updated change comes back here with
// the thread kept. At the limit only Approve and Stop remain. Stop is local (sample data).
type Decision = "waiting" | "approved" | "stopped";

export function ReviewGate({ run }: { run: Run }) {
  const ws = useWorkspace();
  const [decision, setDecision] = useState<Decision>("waiting");
  const [asking, setAsking] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [confirmStop, setConfirmStop] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const wasAsking = useRef(false);

  // The buttons are replaced by the form, so move focus into it (this also scrolls it into view),
  // and put focus back on "Ask for changes" when the person cancels.
  useEffect(() => {
    if (asking) {
      root.current?.querySelector<HTMLTextAreaElement>("#review-feedback")?.focus();
    } else if (wasAsking.current) {
      [...(root.current?.querySelectorAll("button") ?? [])].find((b) => b.textContent?.trim() === "Ask for changes")?.focus();
    }
    wasAsking.current = asking;
  }, [asking]);

  const max = run.refinement?.max ?? ws.maxChanges;
  const used = run.refinement?.n ?? 0;
  const limitReached = used >= max;
  const messages: ThreadMessage[] = run.messages.map((m) => ({ id: m.id, role: m.role, text: m.text, time: m.time }));
  const diffs = run.diffs ?? [];
  const tests = run.tests ?? [];
  const failed = tests.filter((t) => !t.passed).length;
  const blocked = run.guardrail?.state === "blocked";

  if (diffs.length === 0) {
    return <EmptyState title="There is nothing to review yet" description="AAVA will ask for your review here as soon as the change is ready." />;
  }

  const resolved =
    decision === "approved"
      ? { title: "You approved the change", note: "AAVA opens the pull request next. You can undo this until it starts.", onUndo: () => setDecision("waiting") }
      : decision === "stopped"
        ? { title: "You stopped the run", note: "The branch is kept. No pull request is created.", onUndo: () => setDecision("waiting") }
        : undefined;

  const actions = [
    ...(blocked ? [] : [{ label: "Approve and open PR", onClick: () => { ws.advance(); toast("Change approved. AAVA is opening the pull request."); } }]),
    ...(limitReached ? [] : [{ label: "Ask for changes", variant: "outline" as const, onClick: () => setAsking(true) }]),
    { label: "Stop run", variant: "outline" as const, onClick: () => setConfirmStop(true) },
  ];

  const summary = `${diffs.length} changed ${diffs.length === 1 ? "file" : "files"} · ${
    tests.length === 0 ? "no tests ran" : failed > 0 ? `${failed} of ${tests.length} tests fail` : `all ${tests.length} tests pass`
  }`;

  return (
    <div ref={root} className="flex flex-col gap-4">
      <DecisionCard
        label="AAVA needs your review"
        question={blocked ? "This change is blocked" : "Is this change ready for a pull request?"}
        why={blocked ? undefined : "Nothing is merged. Approving only opens a pull request for your team to review."}
        waitingSince={run.waitingSince}
        resolved={resolved}
        actions={asking && decision === "waiting" ? undefined : actions}
      >
        <div className="flex flex-col gap-4">
          <p className={text.meta}>{summary}</p>

          {run.changedSince && (
            <Alert role="status">
              <AlertTitle>I changed the same branch with your note</AlertTitle>
              <AlertDescription>Since the last version: {run.changedSince.join(". ")}. The build and tests ran again.</AlertDescription>
            </Alert>
          )}

          {run.guardrail && (
            <Alert variant={blocked ? "destructive" : "default"} role={blocked ? "alert" : "status"}>
              {blocked ? <ShieldAlertIcon /> : <TriangleAlertIcon />}
              <AlertTitle>{blocked ? "A guardrail blocked this change" : "A guardrail flagged this change"}</AlertTitle>
              <AlertDescription>
                {run.guardrail.where}: {run.guardrail.reason}
              </AlertDescription>
            </Alert>
          )}

          {failed > 0 && !blocked && (
            <Alert>
              <CircleAlertIcon />
              <AlertTitle>{failed === 1 ? "One test fails" : `${failed} tests fail`}</AlertTitle>
              <AlertDescription>Open the Tests tab to see why before you approve.</AlertDescription>
            </Alert>
          )}

          <Tabs defaultValue="changes">
            <TabsList aria-label="What to review" className="w-full">
              <TabsTrigger value="changes">Changes</TabsTrigger>
              <TabsTrigger value="tests">Tests</TabsTrigger>
              <TabsTrigger value="log">Build log</TabsTrigger>
              <TabsTrigger value="preview">Preview</TabsTrigger>
            </TabsList>
            <TabsContent value="changes" className="flex flex-col gap-4 pt-2">
              {diffs.map((d) => (
                <DiffView key={d.file} file={d.file} diff={d.diff} />
              ))}
            </TabsContent>
            <TabsContent value="tests" className="pt-2">
              {tests.length === 0 ? <EmptyState title="No tests ran" description="This change did not run any tests." /> : <TestResults tests={tests} />}
            </TabsContent>
            <TabsContent value="log" className="pt-2">
              {run.buildLog ? <Terminal title="next build" output={run.buildLog} defaultOpen /> : <EmptyState title="No build log" description="The build did not produce any output." />}
            </TabsContent>
            <TabsContent value="preview" className="pt-2">
              {run.previewUrl ? (
                <PreviewFrame src={run.previewUrl} title={`Preview of ${run.story.title}`} />
              ) : (
                <EmptyState title="No preview for this change" description="Only changes to the screen can be previewed. This one changes code behind the scenes." />
              )}
            </TabsContent>
          </Tabs>

          {decision === "waiting" && (used > 0 || limitReached) && (
            <section className="flex flex-col gap-3" aria-label="Changes to the code">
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
                  <AlertDescription>Approve the change as it is, or stop the run and start again with more detail on the story.</AlertDescription>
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
                ws.requestChanges("review", feedback);
                toast("Changes sent. AAVA is revising the code.");
              }}
            >
              <Field>
                <FieldLabel htmlFor="review-feedback">
                  What should change? ({max - used} {max - used === 1 ? "change" : "changes"} left)
                </FieldLabel>
                <Textarea id="review-feedback" value={feedback} onChange={(e) => setFeedback(e.target.value)} placeholder="For example: add more space between the rows on tablet" />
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

      <AlertDialog open={confirmStop} onOpenChange={setConfirmStop}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Stop this run?</AlertDialogTitle>
            <AlertDialogDescription>The run stops here. The branch and everything produced so far are kept. No pull request is created. You can undo this right after.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Keep reviewing</AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              onClick={() => {
                setConfirmStop(false);
                setDecision("stopped");
              }}
            >
              Stop run
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
