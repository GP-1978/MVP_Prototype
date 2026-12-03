"use client";

import { usePathname, useRouter } from "next/navigation";
import { InboxRow, SectionHeader } from "@/components/patterns";
import { ItemGroup } from "@/components/ui/item";
import type { Run } from "@/app/_sample/api";
import { inboxStatusOf, metaOf, needsYou } from "./inbox-status";

// PHASE 0 version of the inbox list: real rows, grouped, selecting one opens the run, so the whole app
// can be clicked through. Task P1-A replaces this file's content with the full Home (greeting, tabs
// with counts, queue reorder, Play mode, loading / empty / error).
export function InboxList({ runs }: { runs: Run[] }) {
  const pathname = usePathname();
  const router = useRouter();

  const group = (title: string, hint: string | undefined, items: Run[]) =>
    items.length > 0 && (
      <section className="flex flex-col gap-3" key={title}>
        <SectionHeader title={title} hint={hint} />
        <ItemGroup>
          {items.map((r) => (
            <InboxRow
              key={r.id}
              status={inboxStatusOf(r)}
              title={r.story.title}
              meta={metaOf(r)}
              source={`${r.story.key} · ${r.story.source}${r.waitingSince ? ` · ${r.waitingSince}` : ""}`}
              progress={r.percent}
              selected={pathname === `/runs/${r.id}` || pathname.startsWith(`/runs/${r.id}/`)}
              onSelect={() => router.push(`/runs/${r.id}`)}
            />
          ))}
        </ItemGroup>
      </section>
    );

  return (
    <div className="flex flex-col gap-6 p-4">
      <h1 className="sr-only">Inbox</h1>
      {group("Waiting on you", "blockers first", runs.filter(needsYou))}
      {group("In progress", undefined, runs.filter((r) => !needsYou(r) && r.status !== "completed"))}
      {group("Completed", undefined, runs.filter((r) => r.status === "completed"))}
    </div>
  );
}
