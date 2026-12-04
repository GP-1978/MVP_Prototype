"use client";

import { useState } from "react";
import { toast } from "sonner";
import { PromptInput } from "@/components/ai-elements";
import { text } from "@/lib/ui-tokens";

// The prompt bar stays on screen for the whole run: before a gate, at the gate, while AAVA revises, and
// back at the gate. The person can add any information at any time (PRD step 6 iii). It is separate from
// "Ask for changes", which opens its own text area inside the gate card. Sample data: nothing is sent.
export function RunPromptBar() {
  const [sent, setSent] = useState<string[]>([]);

  return (
    <section aria-label="Add information for AAVA" className="sticky bottom-0 z-10 flex flex-col gap-2 bg-background pt-2 pb-2">
      {sent.length > 0 && <p className={text.meta}>Added for AAVA: {sent[sent.length - 1]}</p>}
      <PromptInput
        label="Add information for AAVA"
        placeholder="Anything AAVA should know while it works"
        allowAttachments={false}
        note="AAVA uses it at the step in progress."
        onSubmit={(msg) => {
          const t = msg.text.trim();
          if (!t) return;
          setSent((s) => [...s, t]);
          toast("Added. AAVA will use it at the current step.");
        }}
      />
    </section>
  );
}
