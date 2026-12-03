import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Skeleton } from "@/components/ui/skeleton";
import { RunView } from "@/app/_features/frame/RunView";
import { getRun, listRuns } from "@/app/_sample/api";

export async function generateStaticParams() {
  return (await listRuns()).map((r) => ({ id: r.id }));
}

// B3, B4, C1–C5: one route; the run's status picks the view (see RunView).
async function Loaded({ params }: PageProps<"/runs/[id]">) {
  const { id } = await params;
  const run = await getRun(id);
  if (!run) notFound();
  return <RunView run={run} />;
}

export default function RunPage(props: PageProps<"/runs/[id]">) {
  return (
    <Suspense fallback={<div className="mx-auto flex w-full max-w-3xl flex-col gap-4 p-6" role="status" aria-label="Loading the run"><Skeleton className="h-8 w-2/3" /><Skeleton className="h-32 w-full" /></div>}>
      <Loaded {...props} />
    </Suspense>
  );
}
