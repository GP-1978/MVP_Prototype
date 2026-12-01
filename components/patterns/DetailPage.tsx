import type { ReactNode } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { PageHeader } from "./PageHeader";
import { ErrorState } from "./ErrorState";

export interface DetailField {
  label: string;
  value: ReactNode;
}

export interface DetailPageProps {
  title: string;
  subtitle?: string;
  actions?: ReactNode;
  fields: DetailField[];
  loading?: boolean;
  error?: string;
  onRetry?: () => void;
}

export function DetailPage({ title, subtitle, actions, fields, loading, error, onRetry }: DetailPageProps) {
  let body: ReactNode;
  if (error) {
    body = <ErrorState message={error} onRetry={onRetry} />;
  } else if (loading) {
    body = <Skeleton className="h-48 w-full" aria-label="Loading" />;
  } else {
    body = (
      <Card>
        <CardContent>
          <dl className="flex flex-col gap-4">
            {fields.map((f) => (
              <div key={f.label} className="flex flex-col gap-0.5">
                <dt className="text-sm text-muted-foreground">{f.label}</dt>
                <dd className="break-words">{f.value}</dd>
              </div>
            ))}
          </dl>
        </CardContent>
      </Card>
    );
  }
  return (
    <>
      <PageHeader title={title} subtitle={subtitle} actions={actions} />
      {body}
    </>
  );
}
