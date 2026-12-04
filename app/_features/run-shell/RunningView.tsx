"use client";

import { useState } from "react";
import { CircleCheckIcon, RefreshCwIcon, SendIcon } from "lucide-react";
import { toast } from "sonner";
import { RunCard, RunControls } from "@/components/patterns";
import type { RunStatus as ControlStatus } from "@/components/patterns/RunControls";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";
import type { Run } from "@/app/_sample/api";
import { useWorkspace } from "../frame/workspace-context";

// C1 Run in progress. Task P1-B. Shown for status: running, paused, failed.
// The controls are local to this screen (sample data, nothing is sent): pause, resume, retry with a
// short busy state, add information, and kill (which asks first). While AAVA revises after the person
// asked for changes at a gate, a banner says so; the run then returns to that same gate.
type Local = Extract<ControlStatus, "running" | "paused" | "failed" | "killed">;

export function RunningView({ run }: { run: Run }) {
  const ws = useWorkspace();
  const status = (ws.runStatus[run.id] ?? run.status) as Local;
  const setStatus = (next: Local) => ws.setRunStatus(run.id, next);
  const [busy, setBusy] = useState(false);
  const [adding, setAdding] = useState(false);
  const [info, setInfo] = useState("");

  const after = (next: Local, message: string) => {
    setBusy(true);
    window.setTimeout(() => {
      setBusy(false);
      setStatus(next);
      toast(message);
    }, 1000);
  };

  const seeSteps = () => {
    ws.setPanelTab("run");
    ws.setPanelOpen(true);
  };

  const current = run.steps.find((s) => s.status === "current" || s.status === "error");
  const now = status === "killed" ? "Stopped by you" : status === "paused" ? `Paused at ${current?.name ?? "this step"}` : status === "failed" ? `Stopped at ${current?.name ?? "this step"}` : run.activity[0]?.text ?? run.stepLabel;

  return (
    <div className="flex flex-col gap-4">
      <RunCard
        eyebrow={run.stepLabel}
        now={now}
        percent={run.percent}
        detail={`Started ${run.startedAgo} · ${run.model.name} ${run.model.version}`}
        onSeeSteps={seeSteps}
      />

      {run.revising && status !== "killed" && (
        <Alert role="status">
          <RefreshCwIcon />
          <AlertTitle>Changes requested: AAVA is revising the {run.revising.gate === "plan" ? "plan" : "code"}</AlertTitle>
          <AlertDescription>
            You asked: &ldquo;{run.revising.note}&rdquo; I keep everything so far and bring the result back to the same {run.revising.gate === "plan" ? "plan approval" : "code review"}.
          </AlertDescription>
        </Alert>
      )}

      {status === "killed" ? (
        <Alert>
          <CircleCheckIcon />
          <AlertTitle>This run was stopped</AlertTitle>
          <AlertDescription>The branch and everything produced so far are kept. No pull request was created.</AlertDescription>
        </Alert>
      ) : (
        <RunControls
          status={status}
          error={run.error}
          busy={busy}
          onPause={() => after("paused", "Run paused. Nothing runs until you resume.")}
          onResume={() => after("running", "Run resumed.")}
          onRetry={() => after("running", "Retrying the step.")}
          onProvideInfo={() => setAdding(true)}
          onKill={() => after("killed", "Run stopped. The branch is kept.")}
        />
      )}

      {adding && status !== "killed" && (
        <form
          className="flex flex-col gap-3 rounded-lg border bg-card p-4"
          onSubmit={(e) => {
            e.preventDefault();
            if (!info.trim()) return;
            setAdding(false);
            setInfo("");
            after("running", "Information added. Re-running the step.");
          }}
        >
          <Field>
            <FieldLabel htmlFor="run-info">Add information for this step</FieldLabel>
            <Textarea id="run-info" value={info} onChange={(e) => setInfo(e.target.value)} placeholder="For example: use the staging API, or skip the flaky test." />
          </Field>
          <div className="flex gap-2">
            <Button type="submit" disabled={busy || !info.trim()}>
              <SendIcon /> Add and re-run
            </Button>
            <Button type="button" variant="outline" onClick={() => setAdding(false)}>
              Cancel
            </Button>
          </div>
        </form>
      )}
    </div>
  );
}
