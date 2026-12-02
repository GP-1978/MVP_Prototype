import { notFound } from "next/navigation";
import { DocPage } from "../../_docs/doc-page";
import { allDocs } from "../../_docs/nav";
import { pages } from "../../_docs/pages";

export function generateStaticParams() {
  return allDocs.map((d) => ({ slug: d.slug }));
}

export default async function ComponentDocPage({ params }: PageProps<"/patterns/[slug]">) {
  const { slug } = await params;
  const doc = allDocs.find((d) => d.slug === slug);
  const render = pages[slug];
  if (!doc || !render) notFound();
  return (
    <DocPage group={doc.group} title={doc.title} description={doc.description}>
      {render()}
    </DocPage>
  );
}
