"use client";

import { useRef, useState } from "react";
import { MessageSquarePlusIcon, SaveIcon, TriangleAlertIcon, Undo2Icon } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// AI Element: CodeEditor — edit one of the files the agent changed, right in the review panel:
// line numbers, a "Comment for AAVA" note on a line, a problem banner with a quick fix, and
// Discard / Save to branch with an unsaved indicator. It is plain text (no syntax colours).
// Controlled: you hold `value`; `savedValue` is what is on the branch, so "dirty" is value !== savedValue.
export interface CodeProblem {
  line: number;
  title: string;
  why: string;
}

export interface CodeEditorProps {
  file: string;
  value: string;
  onChange: (value: string) => void;
  /** The version on the branch. */
  savedValue: string;
  problem?: CodeProblem;
  onQuickFix?: () => void;
  onAskAgent?: () => void;
  /** Called with the line number and the note when the person sends a comment for the agent. */
  onComment?: (line: number, note: string) => void;
  onSave?: () => void;
  onDiscard?: () => void;
  /** Height of the editing area. Default "h-72". */
  heightClass?: string;
}

export function CodeEditor({ file, value, onChange, savedValue, problem, onQuickFix, onAskAgent, onComment, onSave, onDiscard, heightClass = "h-72" }: CodeEditorProps) {
  const [line, setLine] = useState(1);
  const [commenting, setCommenting] = useState(false);
  const [note, setNote] = useState("");
  const gutter = useRef<HTMLDivElement>(null);
  const dirty = value !== savedValue;
  const lines = value.split("\n");

  const trackLine = (el: HTMLTextAreaElement) => setLine(el.value.slice(0, el.selectionStart).split("\n").length);

  return (
    <div className="flex flex-col gap-3">
      <div className="overflow-hidden rounded-lg border bg-card">
        <div className="flex items-center gap-2 border-b px-3 py-2 text-sm">
          <span className="min-w-0 truncate font-medium">{file}</span>
          {dirty && (
            <Badge variant="outline">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-warning" /> Unsaved changes
            </Badge>
          )}
          <div className="flex-1" />
          <Button variant="ghost" size="sm" onClick={() => setCommenting(true)}>
            <MessageSquarePlusIcon /> Comment for AAVA
          </Button>
        </div>
        <div className={cn("flex font-mono text-xs leading-5", heightClass)}>
          <div ref={gutter} aria-hidden="true" className="w-12 shrink-0 overflow-hidden border-e bg-muted/40 py-2 text-end text-muted-foreground select-none">
            {lines.map((_, i) => (
              <div key={i} className={cn("px-2", i + 1 === line && "bg-muted text-foreground", problem?.line === i + 1 && "bg-destructive/10 text-destructive")}>
                {i + 1}
              </div>
            ))}
          </div>
          <textarea
            aria-label={`Edit ${file}`}
            value={value}
            spellCheck={false}
            wrap="off"
            onChange={(e) => {
              onChange(e.target.value);
              trackLine(e.target);
            }}
            onClick={(e) => trackLine(e.currentTarget)}
            onKeyUp={(e) => trackLine(e.currentTarget)}
            onScroll={(e) => {
              if (gutter.current) gutter.current.scrollTop = e.currentTarget.scrollTop;
            }}
            className="min-w-0 flex-1 resize-none overflow-auto bg-transparent px-3 py-2 leading-5 text-foreground outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
          />
        </div>
        <div className="flex flex-wrap items-center gap-2 border-t px-3 py-2">
          <span role="status" className="text-xs text-muted-foreground">
            {dirty ? "You have changes that aren't on the branch yet." : "Saved to the branch."}
          </span>
          <div className="flex-1" />
          <Button variant="outline" size="sm" disabled={!dirty} onClick={onDiscard}>
            <Undo2Icon /> Discard
          </Button>
          <Button size="sm" disabled={!dirty} onClick={onSave}>
            <SaveIcon /> Save to branch
          </Button>
        </div>
      </div>

      {problem && (
        <Alert variant="destructive" role="status">
          <TriangleAlertIcon />
          <AlertTitle>
            Line {problem.line} · {problem.title}
          </AlertTitle>
          <AlertDescription>
            {problem.why}
            <span className="mt-2 flex flex-wrap gap-2">
              {onQuickFix && (
                <Button size="sm" onClick={onQuickFix}>
                  Apply quick fix
                </Button>
              )}
              {onAskAgent && (
                <Button size="sm" variant="outline" onClick={onAskAgent}>
                  Ask AAVA to fix
                </Button>
              )}
              <Button size="sm" variant="outline" onClick={() => setCommenting(true)}>
                Comment for AAVA
              </Button>
            </span>
          </AlertDescription>
        </Alert>
      )}

      {commenting && (
        <div className="flex flex-col gap-2 rounded-lg border bg-card p-3">
          <label htmlFor="ce-note" className="text-sm font-medium">
            Comment for AAVA · line {line}
          </label>
          <textarea
            id="ce-note"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Tell AAVA what to change here…"
            className="min-h-20 w-full resize-y rounded-lg border border-input bg-transparent px-3 py-2 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
          />
          <div className="flex gap-2">
            <Button
              size="sm"
              disabled={!note.trim()}
              onClick={() => {
                onComment?.(line, note.trim());
                setNote("");
                setCommenting(false);
              }}
            >
              Send to AAVA
            </Button>
            <Button size="sm" variant="ghost" onClick={() => setCommenting(false)}>
              Cancel
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
