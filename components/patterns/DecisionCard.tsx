"use client";

import type { ReactNode } from "react";
import { ClockIcon, Undo2Icon } from "lucide-react";
import { Alert, AlertAction, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Suggestions } from "@/components/ai-elements/suggestion";
import type { ConfirmationAction } from "@/components/ai-elements/confirmation";

// Pattern: DecisionCard — the frame for EVERY human-in-the-loop gate (story confirmation,
// plan approval, code review, escalation, questions, access requests). One look for all gates.
export interface DecisionCardProps {
  /** Small label above the question, e.g. "AAVA needs your approval". */
  label: string;
  /** The question or what needs deciding. */
  question: string;
  /** "Why I'm asking" — shown under the question. */
  why?: string;
  /** How long the gate has been waiting, e.g. "waiting 25 min". Runs are never lost while waiting. */
  waitingSince?: string;
  /** Context to review: diff, plan, logs, test results, fetched story... */
  children?: ReactNode;
  /** Decision buttons (any number). The first non-outline button reads as the primary choice. */
  actions?: ConfirmationAction[];
  /** One-tap replies instead of buttons. */
  replies?: string[];
  onReply?: (reply: string) => void;
  /** When set, the gate is answered: shows a confirmation banner with Undo instead of choices. */
  resolved?: { title: string; note?: string; onUndo?: () => void };
}

export function DecisionCard({
  label,
  question,
  why,
  waitingSince,
  children,
  actions,
  replies,
  onReply,
  resolved,
}: DecisionCardProps) {
  return (
    <div className="flex flex-col gap-3">
      {resolved && (
        <Alert role="status">
          <AlertTitle>{resolved.title}</AlertTitle>
          {resolved.note && <AlertDescription>{resolved.note}</AlertDescription>}
          {resolved.onUndo && (
            <AlertAction>
              <Button variant="ghost" size="sm" onClick={resolved.onUndo}>
                <Undo2Icon /> Undo
              </Button>
            </AlertAction>
          )}
        </Alert>
      )}
      <Card>
        <CardContent className="flex flex-col gap-4">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{label}</p>
            {waitingSince && !resolved && (
              <Badge variant="outline">
                <ClockIcon /> {waitingSince}
              </Badge>
            )}
          </div>
          <div className="flex flex-col gap-1">
            <p className="text-base font-semibold">{question}</p>
            {why && (
              <p className="text-sm text-muted-foreground">
                <span className="font-medium text-foreground">Why I&apos;m asking:</span> {why}
              </p>
            )}
          </div>
          {children}
          {!resolved && replies && onReply && <Suggestions items={replies} onPick={onReply} />}
          {!resolved && actions && actions.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {actions.map((a) => (
                <Button key={a.label} variant={a.variant ?? "default"} onClick={a.onClick}>
                  {a.label}
                </Button>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
