"use client";

import type { FormEvent, ReactNode } from "react";
import { Alert, Button, Card, CardContent, CircularProgress, Stack } from "@/components/ui";
import { PageHeader } from "../PageHeader";

export interface FormPageProps {
  title: string;
  subtitle?: string;
  children: ReactNode; // form fields (TextField etc. — always give them a label)
  submitLabel?: string;
  onSubmit: () => void;
  onCancel?: () => void;
  submitting?: boolean;
  error?: string;
  success?: string;
}

export function FormPage({
  title,
  subtitle,
  children,
  submitLabel = "Save",
  onSubmit,
  onCancel,
  submitting,
  error,
  success,
}: FormPageProps) {
  const handle = (e: FormEvent) => {
    e.preventDefault();
    onSubmit();
  };
  return (
    <>
      <PageHeader title={title} subtitle={subtitle} />
      <Card sx={{ maxWidth: 560 }}>
        <CardContent>
          <Stack spacing={2.5} component="form" onSubmit={handle} noValidate>
            {error && <Alert severity="error">{error}</Alert>}
            {success && <Alert severity="success">{success}</Alert>}
            {children}
            <Stack direction="row" spacing={1} sx={{ justifyContent: "flex-end" }}>
              {onCancel && (
                <Button variant="text" onClick={onCancel} disabled={submitting}>
                  Cancel
                </Button>
              )}
              <Button
                type="submit"
                variant="contained"
                disabled={submitting}
                startIcon={submitting ? <CircularProgress size={16} color="inherit" /> : undefined}
              >
                {submitLabel}
              </Button>
            </Stack>
          </Stack>
        </CardContent>
      </Card>
    </>
  );
}
