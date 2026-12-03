"use client";

import { PlayIcon } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { EmptyState, ErrorState, InboxRow, PlayBar, SectionHeader } from "@/components/patterns";
import { Button } from "@/components/ui/button";
import { ItemGroup } from "@/components/ui/item";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useWorkspace } from "@/app/_features/frame/workspace-context";
import { text } from "@/lib/ui-tokens";
import type { Run } from "@/app/_sample/api";
import { inboxStatusOf, metaOf, needsYou } from "./inbox-status";

// B1 Home (inbox). Task P1-A.
// Tabs filter the list; Play steps through everything that waits on the person, one run at a time.
// `loading` and `error` are props so every state can be shown (the sample data never fails).
type Tab = "needs" | "running" | "done" | "all";

const isRunning = (r: Run) => !needsYou(r) && r.status !== "completed";

const filters: Record<Tab, (r: Run) => boolean> = {
  needs: needsYou,
  running: isRunning,
  done: (r) => r.status === "completed",
  all: () => true,
};

export interface InboxListProps {
  runs: Run[];
  loading?: boolean;
  error?: string;
  onRetry?: () => void;
  userName?: string;
}

export function InboxList({ runs, loading, error, onRetry, userName = "Alex" }: InboxListProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { inboxTab, setInboxTab, playIndex: playing, setPlayIndex: setPlaying } = useWorkspace();
  // "auto" shows what needs the person, or everything when nothing does.
  const tab: Tab = inboxTab === "auto" ? (runs.some(needsYou) ? "needs" : "all") : (inboxTab as Tab);
  const setTab = (t: Tab) => setInboxTab(t);

  const waiting = runs.filter(needsYou);
  const count = (t: Tab) => runs.filter(filters[t]).length;
  const shown = runs.filter(filters[tab]);

  const open = (r: Run) => router.push(`/runs/${r.id}`);
  const play = (index: number) => {
    setPlaying(index);
    open(waiting[index]);
  };

  const row = (r: Run) => (
    <InboxRow
      key={r.id}
      status={inboxStatusOf(r)}
      title={r.story.title}
      meta={metaOf(r)}
      source={`${r.story.key} · ${r.story.source}${r.waitingSince ? ` · ${r.waitingSince}` : ""}`}
      progress={r.percent}
      selected={pathname === `/runs/${r.id}` || pathname.startsWith(`/runs/${r.id}/`)}
      onSelect={() => open(r)}
    />
  );

  const group = (title: string, hint: string | undefined, items: Run[]) =>
    items.length > 0 && (
      <section className="flex flex-col gap-3" key={title}>
        <SectionHeader title={title} hint={hint} />
        <ItemGroup>{items.map(row)}</ItemGroup>
      </section>
    );

  let body;
  if (loading) {
    body = (
      <div className="flex flex-col gap-3" role="status" aria-label="Loading your inbox">
        {[0, 1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-16 w-full" />
        ))}
      </div>
    );
  } else if (error) {
    body = <ErrorState title="Couldn't load your inbox" message={error} onRetry={onRetry} />;
  } else if (shown.length === 0) {
    body =
      tab === "needs" ? (
        <EmptyState title="Nothing is waiting on you" description="AAVA will list a run here when it needs a decision or a review." />
      ) : (
        <EmptyState title="No runs here yet" description="Start a run with a story ID and it will show up in this list." />
      );
  } else if (tab === "all") {
    body = (
      <>
        {group("Waiting on you", "blockers first", shown.filter(needsYou))}
        {group("In progress", undefined, shown.filter(isRunning))}
        {group("Completed", undefined, shown.filter((r) => r.status === "completed"))}
      </>
    );
  } else {
    body = <ItemGroup>{shown.map(row)}</ItemGroup>;
  }

  return (
    <div className="flex flex-col gap-4 p-4">
      <header className="flex flex-col gap-1">
        <h1 className={text.sectionTitle}>Hi {userName}</h1>
        <p className={text.meta}>
          {loading || error
            ? "Your inbox"
            : waiting.length === 0
              ? "Nothing is waiting on you."
              : `${waiting.length} ${waiting.length === 1 ? "run is" : "runs are"} waiting on you.`}
        </p>
      </header>

      {playing !== null && waiting[playing] ? (
        <PlayBar
          position={playing + 1}
          total={waiting.length}
          onPrevious={() => play(playing - 1)}
          onNext={() => play(playing + 1)}
          onExit={() => setPlaying(null)}
        />
      ) : (
        waiting.length > 0 &&
        !loading &&
        !error && (
          <Button variant="outline" className="self-start" onClick={() => play(0)}>
            <PlayIcon /> Play through what&apos;s waiting
          </Button>
        )
      )}

      <Tabs value={tab} onValueChange={(v) => setTab(v as Tab)}>
        <TabsList aria-label="Filter the inbox" className="w-full">
          <TabsTrigger value="needs">Needs you {!loading && count("needs")}</TabsTrigger>
          <TabsTrigger value="running">Running {!loading && count("running")}</TabsTrigger>
          <TabsTrigger value="done">Done {!loading && count("done")}</TabsTrigger>
          <TabsTrigger value="all">All</TabsTrigger>
        </TabsList>
      </Tabs>

      <div className="flex flex-col gap-6">{body}</div>
    </div>
  );
}
