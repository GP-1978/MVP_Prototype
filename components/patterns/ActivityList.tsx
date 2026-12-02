import type { ReactNode } from "react";
import { text } from "@/lib/ui-tokens";

// Pattern: ActivityList — newest-first log of what happened, one line each (time + text).
// Put the "Open the full log" action (a Button variant="link") in `footer`.
export interface ActivityItem {
  time: string;
  text: string;
}

export function ActivityList({ title = "Activity", items, footer }: { title?: string; items: ActivityItem[]; footer?: ReactNode }) {
  return (
    <section className="flex flex-col gap-2" aria-label={title}>
      <h3 className={text.groupTitle}>{title}</h3>
      {items.length === 0 ? (
        <p className="text-sm text-muted-foreground">Nothing has happened yet.</p>
      ) : (
        <ul className="flex flex-col gap-2 text-sm">
          {items.map((a, i) => (
            <li key={`${a.time}-${i}`} className="flex gap-3">
              <time className="w-14 shrink-0 text-muted-foreground">{a.time}</time>
              <span className="min-w-0 break-words">{a.text}</span>
            </li>
          ))}
        </ul>
      )}
      {footer}
    </section>
  );
}
