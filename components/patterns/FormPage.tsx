"use client";

import type { FormEvent, ReactNode } from "react";
import { CircleAlertIcon, CircleCheckIcon } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { FieldGroup } from "@/components/ui/field";
import { Spinner } from "@/components/ui/spinner";
import { PageHeader } from "./PageHeader";

export interface FormPageProps {
  title: string;
  subtitle?: string;
  children: ReactNode; // <Field> blocks: always give inputs a <FieldLabel>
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
      <Card className="max-w-xl">
        <CardContent>
          <form onSubmit={handle} noValidate className="flex flex-col gap-6">
            {error && (
              <Alert variant="destructive">
                <CircleAlertIcon />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
            {success && (
              <Alert>
                <CircleCheckIcon />
                <AlertDescription>{success}</AlertDescription>
              </Alert>
            )}
            <FieldGroup>{children}</FieldGroup>
            <div className="flex justify-end gap-2">
              {onCancel && (
                <Button type="button" variant="ghost" onClick={onCancel} disabled={submitting}>
                  Cancel
                </Button>
              )}
              <Button type="submit" disabled={submitting}>
                {submitting && <Spinner />}
                {submitLabel}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </>
  );
}
