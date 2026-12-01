import type { ReactNode } from "react";
import { ChevronLeftIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

export interface PageHeaderProps {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  /** Line under the title, e.g. a ticket-key link and source: <Button variant="link">PAY-1423</Button> · Jira */
  meta?: ReactNode;
  /** Back link above the header (use for detail views on small screens). */
  back?: { label: string; onClick: () => void };
  actions?: ReactNode;
}

export function PageHeader({ title, subtitle, eyebrow, meta, back, actions }: PageHeaderProps) {
  return (
    <div className="mb-6">
      {back && (
        <Button variant="ghost" size="sm" className="-ml-2 mb-2" onClick={back.onClick}>
          <ChevronLeftIcon /> {back.label}
        </Button>
      )}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          {eyebrow && <p className="mb-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">{eyebrow}</p>}
          <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
          {meta && <div className="mt-1 flex flex-wrap items-center gap-1 text-sm text-muted-foreground">{meta}</div>}
          {subtitle && <p className="mt-1 text-muted-foreground">{subtitle}</p>}
        </div>
        {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
      </div>
    </div>
  );
}
