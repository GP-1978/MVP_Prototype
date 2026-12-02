"use client";

import { useState } from "react";
import { CircleAlertIcon, CirclePauseIcon, CirclePlayIcon, CircleXIcon, MessageSquarePlusIcon, PauseIcon, PlayIcon, RotateCcwIcon, SquareIcon, UserRoundIcon, CircleCheckIcon } from "lucide-react";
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
import { Spinner } from "@/components/ui/spinner";

// Pattern: RunControls — the platform-level controls for a run (PRD step 6): pause, resume, kill,
// retry after a node failure, and add information then re-run.
//
// ── Spec (what is offered in each status) ─────────────────────────────────────────────────────
//   running    Pause · Kill                      The run is executing a step.
//   paused     Resume · Add info · Kill          Stopped by the user; nothing runs until Resume.
//   failed     Retry step · Add info · Kill      A node failed (e.g. a 4xx/5xx from upstream). Shows the
//                                                 error in plain language with the next step.
//   waiting    Kill                              Paused at a human-approval gate. The gate itself is the
//                                                 pause, so there is no Pause; answer the gate to continue.
//   completed  (none)                            Finished; the PR is open.
//   killed     (none)                            Stopped by the user; the branch is kept, no PR is created.
// • Kill always asks first (it cannot be undone) and says what is kept.
// • "Add info" is the nice-to-have: give extra context at any step and re-run that step.
// • While an action is in flight (`busy`) every control is disabled and the status shows a spinner.
// • A run that waits hours at a gate is never lost or timed out by these controls.
export type RunStatus = "running" | "paused" | "failed" | "waiting" | "completed" | "killed";

export interface RunError {
  /** Plain-language title, e.g. "The tracker didn't respond". */
  title: string;
  /** What happened, e.g. "Jira returned a 503 while fetching the story." */
  detail?: string;
  /** What the person can do next, e.g. "Retry now, or add information and re-run the step." */
  nextStep?: string;
}

export interface RunControlsProps {
  status: RunStatus;
  /** e.g. "Step 4 of 7 · Implement". */
  stepLabel?: string;
  /** Shown when `status` is "failed". */
  error?: RunError;
  /** An action is in flight: controls disabled, spinner shown. */
  busy?: boolean;
  onPause?: () => void;
  onResume?: () => void;
  onRetry?: () => void;
  /** Gives the person a place to add information (opens your own form or the prompt bar). */
  onProvideInfo?: () => void;
  onKill?: () => void;
}

const statusMeta: Record<RunStatus, { label: string; icon: React.ReactNode }> = {
  running: { label: "Running", icon: <CirclePlayIcon /> },
  paused: { label: "Paused", icon: <CirclePauseIcon /> },
  failed: { label: "Step failed", icon: <CircleAlertIcon /> },
  waiting: { label: "Waiting for you", icon: <UserRoundIcon /> },
  completed: { label: "Completed", icon: <CircleCheckIcon /> },
  killed: { label: "Stopped", icon: <CircleXIcon /> },
};

export function RunControls({ status, stepLabel, error, busy, onPause, onResume, onRetry, onProvideInfo, onKill }: RunControlsProps) {
  const [confirmKill, setConfirmKill] = useState(false);
  const meta = statusMeta[status];
  const canKill = status === "running" || status === "paused" || status === "failed" || status === "waiting";

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2" role="status" aria-live="polite">
        <Badge variant={status === "failed" ? "destructive" : "outline"}>
          {busy ? <Spinner /> : meta.icon}
          {meta.label}
        </Badge>
        {stepLabel && <span className="text-sm text-muted-foreground">{stepLabel}</span>}
      </div>

      {status === "failed" && error && (
        <Alert variant="destructive">
          <CircleAlertIcon />
          <AlertTitle>{error.title}</AlertTitle>
          <AlertDescription>
            {error.detail}
            {error.nextStep && <span className="block">{error.nextStep}</span>}
          </AlertDescription>
        </Alert>
      )}

      <div className="flex flex-wrap gap-2">
        {status === "running" && (
          <Button variant="outline" disabled={busy} onClick={onPause}>
            <PauseIcon /> Pause
          </Button>
        )}
        {status === "paused" && (
          <Button disabled={busy} onClick={onResume}>
            <PlayIcon /> Resume
          </Button>
        )}
        {status === "failed" && (
          <Button disabled={busy} onClick={onRetry}>
            <RotateCcwIcon /> Retry step
          </Button>
        )}
        {(status === "paused" || status === "failed") && onProvideInfo && (
          <Button variant="outline" disabled={busy} onClick={onProvideInfo}>
            <MessageSquarePlusIcon /> Add info
          </Button>
        )}
        {canKill && (
          <Button variant="outline" disabled={busy} onClick={() => setConfirmKill(true)}>
            <SquareIcon className="fill-current" /> Kill run
          </Button>
        )}
      </div>

      <AlertDialog open={confirmKill} onOpenChange={setConfirmKill}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Stop this run?</AlertDialogTitle>
            <AlertDialogDescription>
              The run stops at the current step and can&apos;t be resumed. The branch and everything produced so far are kept. No pull request is created.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Keep running</AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              onClick={() => {
                setConfirmKill(false);
                onKill?.();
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
