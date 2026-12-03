import { notFound } from "next/navigation";
import { RunView } from "@/app/_features/frame/RunView";
import { getRun, listRuns } from "@/app/_sample/api";

export async function generateStaticParams() {
  return (await listRuns()).map((r) => ({ id: r.id }));
}

// B3, B4, C1–C5: one route; the run's status picks the view (see RunView).
export default async function RunPage({ params }: PageProps<"/runs/[id]">) {
  const { id } = await params;
  const run = await getRun(id);
  if (!run) notFound();
  return <RunView run={run} />;
}
