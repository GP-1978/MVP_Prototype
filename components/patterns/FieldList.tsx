import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

// Pattern: FieldList — label / value pairs (Type, Status, Assignee, Reporter, Sprint ...).
//   layout="stacked" label above value (narrow panels, default)
//   layout="inline"  label and value on one line (wider panels); stacks again on phones
export interface Field {
  label: string;
  value: ReactNode;
}

export function FieldList({ fields, layout = "stacked", className }: { fields: Field[]; layout?: "stacked" | "inline"; className?: string }) {
  return (
    <dl className={cn("flex flex-col text-sm", layout === "stacked" ? "gap-3" : "gap-2", className)}>
      {fields.map((f) => (
        <div key={f.label} className={cn("flex min-w-0 flex-col", layout === "stacked" ? "gap-0.5" : "gap-0.5 sm:flex-row sm:gap-4")}>
          <dt className={cn("text-muted-foreground", layout === "inline" && "sm:w-32 sm:shrink-0")}>{f.label}</dt>
          <dd className="m-0 min-w-0 break-words">{f.value}</dd>
        </div>
      ))}
    </dl>
  );
}
