"use client";

import { useState } from "react";
import { toast } from "sonner";
import { DecisionCard, EmptyState, ProcessMatchCard, ProcessMatchList } from "@/components/patterns";
import type { Run } from "@/app/_sample/api";
import { useWorkspace } from "../frame/workspace-context";

// C0b Choose a process (PRD step 4). Task P2-C. Shown for status: choosing-process.
// AAVA ranks the processes by rules on the story fields; the person picks one and it runs.
// This is a choice, not one of the PRD's approval gates.
export function ProcessGate({ run }: { run: Run }) {
  const ws = useWorkspace();
  const matches = run.matches ?? [];
  const [picked, setPicked] = useState(matches[0]?.id);
  const chosen = matches.find((m) => m.id === picked);

  if (matches.length === 0) {
    return <EmptyState title="No process matches this story" description="Browse the process library to pick one yourself." />;
  }

  return (
    <DecisionCard
      label="AAVA needs you to choose a process"
      question="How should AAVA run this story?"
      why="These are ranked by the story's type, labels, tech stack and size. The first one fits best."
      waitingSince={run.waitingSince}
      actions={[
        {
          label: chosen ? `Use ${chosen.name}` : "Use this process",
          onClick: () => {
            if (!chosen) return;
            ws.advance();
            toast(`${chosen.name} started.`);
          },
        },
      ]}
    >
      <ProcessMatchList>
        {matches.map((m, i) => (
          <ProcessMatchCard
            key={m.id}
            rank={i + 1}
            best={i === 0}
            name={m.name}
            rationale={m.rationale}
            steps={m.steps}
            tags={m.tags}
            selected={picked === m.id}
            onSelect={() => setPicked(m.id)}
          />
        ))}
      </ProcessMatchList>
    </DecisionCard>
  );
}
