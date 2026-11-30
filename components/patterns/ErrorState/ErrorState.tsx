"use client";

import { Alert, Button, Stack } from "@/components/ui";

export interface ErrorStateProps {
  message: string;
  onRetry?: () => void;
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <Stack spacing={2} sx={{ py: 4, alignItems: "flex-start" }}>
      <Alert severity="error" sx={{ width: "100%" }}>
        {message}
      </Alert>
      {onRetry && (
        <Button variant="outlined" onClick={onRetry}>
          Try again
        </Button>
      )}
    </Stack>
  );
}
