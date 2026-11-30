"use client";

import type { ReactNode } from "react";
import { Card, CardContent, Skeleton, Stack, Typography } from "@/components/ui";
import { PageHeader } from "../PageHeader";
import { ErrorState } from "../ErrorState";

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
    body = <Skeleton variant="rounded" height={200} aria-label="Loading" />;
  } else {
    body = (
      <Card>
        <CardContent>
          <Stack spacing={2} component="dl" sx={{ m: 0 }}>
            {fields.map((f) => (
              <Stack key={f.label} spacing={0.25}>
                <Typography component="dt" variant="body2" color="text.secondary">
                  {f.label}
                </Typography>
                <Typography component="dd" sx={{ m: 0, overflowWrap: "anywhere" }}>
                  {f.value}
                </Typography>
              </Stack>
            ))}
          </Stack>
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
