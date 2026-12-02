import Link from "next/link";
import { text } from "@/lib/ui-tokens";
import { docsNav } from "../_docs/nav";

export default function DocsOverview() {
  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col gap-1">
        <h1 className={text.pageTitle}>Design system</h1>
        <p className="text-muted-foreground">
          shadcn/ui + AI Elements on Tailwind, with Lucide icons and light/dark. Pick a component in the sidebar: one component, one page, with its variations and states.
        </p>
      </header>
      {docsNav.map((g) => (
        <section key={g.group} className="flex flex-col gap-4" aria-label={g.group}>
          <h2 className={text.sectionTitle}>{g.group}</h2>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {g.items.map((i) => (
              <li key={i.slug}>
                <Link href={`/patterns/${i.slug}`} className="flex h-full flex-col gap-1 rounded-lg border bg-card p-4 transition-colors hover:bg-muted/50 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none">
                  <span className={text.itemTitle}>{i.title}</span>
                  <span className={text.meta}>{i.description}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
