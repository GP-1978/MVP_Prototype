import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Skeleton } from "@/components/ui/skeleton";
import { RunRecord } from "@/app/_features/record/RunRecord";
import { getRun, listRuns } from "@/app/_sample/api";

export async function generateStaticParams() {
  return (await listRuns()).map((r) => ({ id: r.id }));
}

// D1 Run record (audit and metrics).
async function Loaded({ params }: PageProps<"/runs/[id]/record">) {
  const { id } = await params;
  const run = await getRun(id);
  if (!run) notFound();
  return <RunRecord run={run} />;
}

export default function RunRecordPage(props: PageProps<"/runs/[id]/record">) {
  return (
    <Suspense fallback={<div className="mx-auto flex w-full max-w-3xl flex-col gap-4 p-6" role="status" aria-label="Loading the run"><Skeleton className="h-8 w-2/3" /><Skeleton className="h-32 w-full" /></div>}>
      <Loaded {...props} />
    </Suspense>
  );
}
