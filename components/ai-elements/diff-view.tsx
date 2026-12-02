"use client";

import { Fragment, useRef, useState, type ReactNode } from "react";
import { ChevronDownIcon, ChevronUpIcon, Columns2Icon, EllipsisIcon, Rows2Icon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CodeBlockCopyButton } from "@/components/ui/code-block";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { useIsMobile } from "@/hooks/use-mobile";
import { cn } from "@/lib/utils";

// AI Element: DiffView — a code change shown like the VS Code diff editor / Source Control view.
//   "split"  = side by side (horizontal): Original on the left, Modified on the right, with empty
//              filler cells where a line has no counterpart.
//   "inline" = one column (vertical): removed lines directly above added lines.
// Both show old/new line numbers, +/− signs, word-level highlights inside changed lines,
// collapsed "unchanged lines hidden" bars between hunks, previous/next-change buttons and copy.
// Input is a unified diff string (what `git diff` prints). Syntax colouring is not applied.
export type DiffMode = "split" | "inline";

type Kind = "ctx" | "add" | "del";
interface Line {
  kind: Kind;
  text: string;
  oldNo?: number;
  newNo?: number;
}
interface Hunk {
  oldStart: number;
  oldCount: number;
  newStart: number;
  newCount: number;
  context: string;
  lines: Line[];
}

function parse(diff: string): Hunk[] {
  const hunks: Hunk[] = [];
  let cur: Hunk | undefined;
  let o = 0;
  let n = 0;
  for (const raw of diff.replace(/\r?\n$/, "").split(/\r?\n/)) {
    const m = raw.match(/^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@ ?(.*)$/);
    if (m) {
      cur = { oldStart: +m[1], oldCount: m[2] === undefined ? 1 : +m[2], newStart: +m[3], newCount: m[4] === undefined ? 1 : +m[4], context: m[5] ?? "", lines: [] };
      hunks.push(cur);
      o = cur.oldStart;
      n = cur.newStart;
      continue;
    }
    if (!cur) {
      // Bare +/-/space lines with no hunk header: treat as one hunk starting at line 1.
      if (/^(diff |index |--- |\+\+\+ )/.test(raw)) continue;
      cur = { oldStart: 1, oldCount: 0, newStart: 1, newCount: 0, context: "", lines: [] };
      hunks.push(cur);
      o = 1;
      n = 1;
    }
    if (raw.startsWith("\\")) continue; // "\ No newline at end of file"
    if (raw.startsWith("+")) cur.lines.push({ kind: "add", text: raw.slice(1), newNo: n++ });
    else if (raw.startsWith("-")) cur.lines.push({ kind: "del", text: raw.slice(1), oldNo: o++ });
    else cur.lines.push({ kind: "ctx", text: raw.startsWith(" ") ? raw.slice(1) : raw, oldNo: o++, newNo: n++ });
  }
  return hunks;
}

// Highlight only the part of a changed line that differs (common prefix/suffix trimmed).
function splitWords(a: string, b: string) {
  let p = 0;
  while (p < a.length && p < b.length && a[p] === b[p]) p++;
  let s = 0;
  while (s < a.length - p && s < b.length - p && a[a.length - 1 - s] === b[b.length - 1 - s]) s++;
  return {
    a: [a.slice(0, p), a.slice(p, a.length - s), a.slice(a.length - s)] as const,
    b: [b.slice(0, p), b.slice(p, b.length - s), b.slice(b.length - s)] as const,
  };
}

function Code({ text, parts, kind }: { text: string; parts?: readonly [string, string, string]; kind: Kind }) {
  if (!parts || kind === "ctx") return <>{text === "" ? " " : text}</>;
  const mark = kind === "add" ? "bg-success/30" : "bg-destructive/30";
  return (
    <>
      {parts[0]}
      {parts[1] && <span className={cn("rounded-sm", mark)}>{parts[1]}</span>}
      {parts[2]}
    </>
  );
}

interface Side {
  line: Line;
  parts?: readonly [string, string, string];
}
type SplitRow = { type: "row"; left?: Side; right?: Side; change?: number } | { type: "gap"; hidden: number; context?: string };
type InlineRow = { type: "row"; side: Side; change?: number } | { type: "gap"; hidden: number; context?: string };

function build(hunks: Hunk[]) {
  const split: SplitRow[] = [];
  const inline: InlineRow[] = [];
  let changes = 0;
  let prevNewEnd = 0;

  hunks.forEach((h) => {
    const hidden = h.newStart - prevNewEnd - 1;
    if (hidden > 0 || h.context) {
      split.push({ type: "gap", hidden: Math.max(hidden, 0), context: h.context });
      inline.push({ type: "gap", hidden: Math.max(hidden, 0), context: h.context });
    }
    prevNewEnd = h.newStart + h.newCount - 1;

    let i = 0;
    while (i < h.lines.length) {
      const l = h.lines[i];
      if (l.kind === "ctx") {
        split.push({ type: "row", left: { line: l }, right: { line: l } });
        inline.push({ type: "row", side: { line: l } });
        i++;
        continue;
      }
      // A change block: consecutive deletions then additions.
      const dels: Line[] = [];
      const adds: Line[] = [];
      while (i < h.lines.length && h.lines[i].kind === "del") dels.push(h.lines[i++]);
      while (i < h.lines.length && h.lines[i].kind === "add") adds.push(h.lines[i++]);
      const id = changes++;
      const paired = Math.min(dels.length, adds.length);
      const words = Array.from({ length: paired }, (_, k) => splitWords(dels[k].text, adds[k].text));
      for (let k = 0; k < Math.max(dels.length, adds.length); k++) {
        split.push({
          type: "row",
          change: k === 0 ? id : undefined,
          left: dels[k] ? { line: dels[k], parts: words[k]?.a } : undefined,
          right: adds[k] ? { line: adds[k], parts: words[k]?.b } : undefined,
        });
      }
      dels.forEach((d, k) => inline.push({ type: "row", change: k === 0 ? id : undefined, side: { line: d, parts: words[k]?.a } }));
      adds.forEach((a, k) => inline.push({ type: "row", change: dels.length === 0 && k === 0 ? id : undefined, side: { line: a, parts: words[k]?.b } }));
    }
  });
  return { split, inline, changes };
}

const bg: Record<Kind, string> = { ctx: "", add: "bg-success/10", del: "bg-destructive/10" };
const sign: Record<Kind, string> = { ctx: " ", add: "+", del: "−" };

function Gutter({ n, kind }: { n?: number; kind: Kind }) {
  return (
    <span aria-hidden className={cn("w-10 shrink-0 select-none px-2 text-end text-muted-foreground", kind === "add" && "text-success", kind === "del" && "text-destructive")}>
      {n ?? ""}
    </span>
  );
}

function Cell({ side, which }: { side?: Side; which: "old" | "new" }) {
  if (!side) return <div aria-hidden className="bg-muted/40" />;
  const { line, parts } = side;
  return (
    <div className={cn("flex min-w-0", bg[line.kind])}>
      <Gutter n={which === "old" ? line.oldNo : line.newNo} kind={line.kind} />
      <span aria-hidden className="w-4 shrink-0 select-none text-center text-muted-foreground">{sign[line.kind]}</span>
      <span className="min-w-0 flex-1 whitespace-pre-wrap break-words pe-2">
        {line.kind === "add" && <span className="sr-only">Added: </span>}
        {line.kind === "del" && <span className="sr-only">Removed: </span>}
        <Code text={line.text} parts={parts} kind={line.kind} />
      </span>
    </div>
  );
}

function Gap({ hidden, context, cols }: { hidden: number; context?: string; cols: 1 | 2 }) {
  return (
    <div className={cn("flex items-center gap-2 border-y bg-muted/50 px-3 py-1 text-muted-foreground", cols === 2 && "col-span-2")}>
      <EllipsisIcon className="size-3.5" />
      <span>
        {[hidden > 0 ? `${hidden} unchanged line${hidden === 1 ? "" : "s"} hidden` : "", context].filter(Boolean).join(" · ")}
      </span>
    </div>
  );
}

export interface DiffViewProps {
  file: string;
  /** Unified diff text (what `git diff` prints). */
  diff: string;
  /** Controlled view mode. */
  mode?: DiffMode;
  /** Initial mode when uncontrolled. Defaults to "split" on desktop and "inline" on phones. */
  defaultMode?: DiffMode;
  onModeChange?: (mode: DiffMode) => void;
  /** Column titles in split view. */
  originalLabel?: string;
  modifiedLabel?: string;
  className?: string;
}

export function DiffView({ file, diff, mode, defaultMode, onModeChange, originalLabel = "Original", modifiedLabel = "Modified", className }: DiffViewProps) {
  const isMobile = useIsMobile();
  const [own, setOwn] = useState<DiffMode | undefined>(defaultMode);
  const [current, setCurrent] = useState(-1);
  const root = useRef<HTMLDivElement>(null);

  const hunks = parse(diff);
  const { split, inline, changes } = build(hunks);
  const all = hunks.flatMap((h) => h.lines);
  const added = all.filter((l) => l.kind === "add").length;
  const removed = all.filter((l) => l.kind === "del").length;
  const first = hunks[0];
  const status = first && first.oldStart === 0 && first.oldCount === 0 ? "A" : first && first.newStart === 0 && first.newCount === 0 ? "D" : "M";
  const statusTone = { A: "text-success", D: "text-destructive", M: "text-warning" }[status];
  const statusName = { A: "Added", D: "Deleted", M: "Modified" }[status];

  const active: DiffMode = mode ?? own ?? (isMobile ? "inline" : "split");
  const setMode = (m: DiffMode) => {
    setOwn(m);
    onModeChange?.(m);
  };

  const go = (dir: 1 | -1) => {
    if (changes === 0) return;
    const next = current === -1 ? (dir === 1 ? 0 : changes - 1) : (current + dir + changes) % changes;
    setCurrent(next);
    root.current?.querySelector(`[data-change="${next}"]`)?.scrollIntoView({ block: "center", behavior: "smooth" });
  };

  const mark = (change?: number) => (change === undefined ? undefined : { "data-change": change, "data-active": change === current ? "" : undefined });
  const activeCls = "data-active:outline-1 data-active:-outline-offset-1 data-active:outline-ring";

  let body: ReactNode;
  if (hunks.length === 0 || changes === 0) {
    body = <p className="p-4 text-sm text-muted-foreground">No changes.</p>;
  } else if (active === "split") {
    body = (
      <>
        <div className="grid grid-cols-2 border-b bg-muted/30 font-sans text-xs text-muted-foreground">
          <span className="truncate px-3 py-1.5">{originalLabel}</span>
          <span className="truncate border-s px-3 py-1.5">{modifiedLabel}</span>
        </div>
        <div className="grid grid-cols-2 divide-x-0 font-mono text-xs leading-relaxed">
          {split.map((r, i) =>
            r.type === "gap" ? (
              <Gap key={i} hidden={r.hidden} context={r.context} cols={2} />
            ) : (
              <Fragment key={i}>
                <div {...mark(r.change)} className={activeCls}>
                  <Cell side={r.left} which="old" />
                </div>
                <div className={cn("border-s", activeCls)} {...mark(r.change)}>
                  <Cell side={r.right} which="new" />
                </div>
              </Fragment>
            ),
          )}
        </div>
      </>
    );
  } else {
    body = (
      <div className="font-mono text-xs leading-relaxed">
        {inline.map((r, i) =>
          r.type === "gap" ? (
            <Gap key={i} hidden={r.hidden} context={r.context} cols={1} />
          ) : (
            <div key={i} {...mark(r.change)} className={cn("flex", bg[r.side.line.kind], activeCls)}>
              <Gutter n={r.side.line.oldNo} kind={r.side.line.kind} />
              <Gutter n={r.side.line.newNo} kind={r.side.line.kind} />
              <span aria-hidden className="w-4 shrink-0 select-none text-center text-muted-foreground">{sign[r.side.line.kind]}</span>
              <span className="min-w-0 flex-1 whitespace-pre-wrap break-words pe-2">
                {r.side.line.kind === "add" && <span className="sr-only">Added: </span>}
                {r.side.line.kind === "del" && <span className="sr-only">Removed: </span>}
                <Code text={r.side.line.text} parts={r.side.parts} kind={r.side.line.kind} />
              </span>
            </div>
          ),
        )}
      </div>
    );
  }

  return (
    <div ref={root} role="region" aria-label={`Changes in ${file}`} className={cn("overflow-hidden rounded-lg border bg-card text-card-foreground", className)}>
      <div className="flex flex-wrap items-center gap-2 border-b px-3 py-2 text-sm">
        <Badge variant="outline" className={cn("font-mono", statusTone)} title={statusName} aria-label={statusName}>
          {status}
        </Badge>
        <span className="min-w-0 truncate font-medium">{file}</span>
        <span className="text-xs text-muted-foreground">
          <span className="text-success">+{added}</span> <span className="text-destructive">−{removed}</span>
        </span>
        <div className="flex-1" />
        {changes > 0 && (
          <div className="flex items-center gap-1">
            <span className="text-xs text-muted-foreground" aria-live="polite">
              {current === -1 ? `${changes} change${changes === 1 ? "" : "s"}` : `${current + 1} of ${changes}`}
            </span>
            <Button variant="ghost" size="icon-sm" aria-label="Previous change" onClick={() => go(-1)}>
              <ChevronUpIcon />
            </Button>
            <Button variant="ghost" size="icon-sm" aria-label="Next change" onClick={() => go(1)}>
              <ChevronDownIcon />
            </Button>
          </div>
        )}
        <ToggleGroup aria-label="Diff layout" value={[active]} onValueChange={(v) => v[0] && setMode(v[0] as DiffMode)} variant="outline" size="sm" spacing={0}>
          <ToggleGroupItem value="split" aria-label="Side by side" title="Side by side">
            <Columns2Icon />
          </ToggleGroupItem>
          <ToggleGroupItem value="inline" aria-label="Inline" title="Inline">
            <Rows2Icon />
          </ToggleGroupItem>
        </ToggleGroup>
        <CodeBlockCopyButton value={diff} size="icon-sm" aria-label="Copy diff" />
      </div>
      {body}
    </div>
  );
}
