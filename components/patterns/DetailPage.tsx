import type { ReactNode } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { PageHeader } from "./PageHeader";
import { ErrorState } from "./ErrorState";
import { FieldList } from "./FieldList";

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
          <FieldList fields={fields} layout="inline" />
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
