import type { ReactNode } from "react";
import { space, text } from "@/lib/ui-tokens";
import { cn } from "@/lib/utils";

// Every docs page uses this frame, so every component is documented the same way:
// group (eyebrow) → title → one-line description → a single bordered panel with the demos.
export function DocPage({ group, title, description, children }: { group?: string; title: string; description: string; children: ReactNode }) {
  return (
    <article className={cn("flex flex-col", space.roomy.gap)}>
      <header className="flex flex-col gap-1">
        {group && <p className={text.eyebrow}>{group}</p>}
        <h1 className={text.pageTitle}>{title}</h1>
        <p className="text-muted-foreground">{description}</p>
      </header>
      <div className={cn("rounded-lg border bg-card text-card-foreground", space.roomy.pad)}>{children}</div>
    </article>
  );
}
