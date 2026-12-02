"use client";

import { useState } from "react";
import { toast } from "sonner";
import { CodeEditor } from "@/components/ai-elements";
import { Variant } from "./shared";

const original = ["export function total(items: number[]) {", "  const sum = items.reduce((a, b) => a + b);", "  return sum;", "}"].join("\n");

function EditorPlayground() {
  const [saved, setSaved] = useState(original);
  const [value, setValue] = useState(original);
  return (
    <CodeEditor
      file="src/cart/total.ts"
      value={value}
      savedValue={saved}
      onChange={setValue}
      problem={value.includes("reduce((a, b) => a + b)") ? { line: 2, title: "reduce has no starting value", why: "An empty list would throw. Give reduce a starting value of 0." } : undefined}
      onQuickFix={() => setValue((v) => v.replace("reduce((a, b) => a + b)", "reduce((a, b) => a + b, 0)"))}
      onAskAgent={() => toast("Asked AAVA to fix it")}
      onComment={(line, note) => toast(`Sent to AAVA (line ${line}): ${note}`)}
      onSave={() => {
        setSaved(value);
        toast("Saved to the branch");
      }}
      onDiscard={() => setValue(saved)}
    />
  );
}

export function CodeEditorDoc() {
  return (
    <div className="flex flex-col gap-8">
      <p className="text-sm text-muted-foreground">
        Props: <code>file</code>, <code>value</code>, <code>onChange</code>, <code>savedValue</code>, <code>problem</code> (line, title, why), <code>onQuickFix</code>, <code>onAskAgent</code>, <code>onComment</code>, <code>onSave</code>, <code>onDiscard</code>. Plain text, no syntax colours. Controlled: unsaved means <code>value</code> differs from <code>savedValue</code>.
      </p>
      <Variant label="Try it — click Apply quick fix, edit a line, comment, then Save or Discard">
        <EditorPlayground />
      </Variant>
      <Variant label="Clean, no problems">
        <CodeEditor file="src/cart/EmptyCart.tsx" value={"export function EmptyCart() {\n  return null;\n}"} savedValue={"export function EmptyCart() {\n  return null;\n}"} onChange={() => {}} heightClass="h-40" />
      </Variant>
    </div>
  );
}
