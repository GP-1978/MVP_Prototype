import { notFound } from "next/navigation";
import { RunRecord } from "@/app/_features/record/RunRecord";
import { getRun, listRuns } from "@/app/_sample/api";

export async function generateStaticParams() {
  return (await listRuns()).map((r) => ({ id: r.id }));
}

// D1 Run record (audit and metrics).
export default async function RunRecordPage({ params }: PageProps<"/runs/[id]/record">) {
  const { id } = await params;
  const run = await getRun(id);
  if (!run) notFound();
  return <RunRecord run={run} />;
}
