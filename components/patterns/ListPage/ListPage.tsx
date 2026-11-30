"use client";

import type { ReactNode } from "react";
import {
  Skeleton,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@/components/ui";
import { PageHeader } from "../PageHeader";
import { EmptyState } from "../EmptyState";
import { ErrorState } from "../ErrorState";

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
      <Stack spacing={1} aria-busy="true" aria-label="Loading">
        {[0, 1, 2, 3].map((i) => (
          <Skeleton key={i} variant="rounded" height={48} />
        ))}
      </Stack>
    );
  } else if (rows.length === 0) {
    body = <EmptyState title={emptyTitle} description={emptyDescription} action={emptyAction} />;
  } else {
    body = (
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              {columns.map((c) => (
                <TableCell key={c.header}>{c.header}</TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.map((row) => (
              <TableRow key={getRowId(row)} hover>
                {columns.map((c) => (
                  <TableCell key={c.header} sx={{ maxWidth: 280, overflowWrap: "anywhere" }}>
                    {c.render(row)}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    );
  }

  return (
    <>
      <PageHeader title={title} subtitle={subtitle} actions={actions} />
      {body}
    </>
  );
}
