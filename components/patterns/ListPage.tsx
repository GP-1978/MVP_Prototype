import type { ReactNode } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { PageHeader } from "./PageHeader";
import { EmptyState } from "./EmptyState";
import { ErrorState } from "./ErrorState";

export interface ListColumn<T> {
  header: string;
  render: (row: T) => ReactNode;
}

export interface ListPageProps<T> {
  title: string;
  subtitle?: string;
  actions?: ReactNode;
  columns: ListColumn<T>[];
  rows: T[];
  getRowId: (row: T) => string;
  loading?: boolean;
  error?: string;
  onRetry?: () => void;
  emptyTitle?: string;
  emptyDescription?: string;
  emptyAction?: ReactNode;
}

// Handles loading, error and empty states for you.
export function ListPage<T>({
  title,
  subtitle,
  actions,
  columns,
  rows,
  getRowId,
  loading,
  error,
  onRetry,
  emptyTitle = "Nothing here yet",
  emptyDescription,
  emptyAction,
}: ListPageProps<T>) {
  let body: ReactNode;
  if (error) {
    body = <ErrorState message={error} onRetry={onRetry} />;
  } else if (loading) {
    body = (
      <div className="flex flex-col gap-2" aria-busy="true" aria-label="Loading">
        {[0, 1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-12 w-full" />
        ))}
      </div>
    );
  } else if (rows.length === 0) {
    body = <EmptyState title={emptyTitle} description={emptyDescription} action={emptyAction} />;
  } else {
    body = (
      <div className="rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              {columns.map((c) => (
                <TableHead key={c.header}>{c.header}</TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((row) => (
              <TableRow key={getRowId(row)}>
                {columns.map((c) => (
                  <TableCell key={c.header} className="max-w-72 whitespace-normal break-words">
                    {c.render(row)}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    );
  }

  return (
    <>
      <PageHeader title={title} subtitle={subtitle} actions={actions} />
      {body}
    </>
  );
}
