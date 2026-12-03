"use client";

import { useEffect, useRef, useState } from "react";
import { CircleAlertIcon, SearchIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { text } from "@/lib/ui-tokens";
import { SCENARIO_RUN_ID, SCENARIO_STORY_ID } from "@/app/_sample/journey";
import { useWorkspace } from "../frame/workspace-context";

// B2 New run: story ID (PRD step 2). Task P2-A. Route: /new.
// The source is detected from the ID format: PROJ-123 is Jira, a plain number is Azure DevOps.
// In this scenario only PROJ-118 exists; any other valid ID shows "not found".
type Source = "Jira" | "Azure DevOps" | undefined;

function detect(id: string): Source {
  if (/^[A-Z][A-Z0-9]+-\d+$/.test(id)) return "Jira";
  if (/^\d+$/.test(id)) return "Azure DevOps";
  return undefined;
}

export function NewRunSheet() {
  const router = useRouter();
  const ws = useWorkspace();
  const [value, setValue] = useState("");
  const [error, setError] = useState<string>();
  const [fetching, setFetching] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const id = value.trim().toUpperCase();
  const source = detect(id);

  // A run is already in progress in this demo: say so instead of starting a second one.
  if (ws.stage > 0) {
    return (
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-4 p-6">
        <Alert role="status">
          <AlertTitle>A run is already in progress</AlertTitle>
          <AlertDescription>This demo follows one story at a time. Open it from the inbox, or use Restart demo in the profile menu to begin again.</AlertDescription>
        </Alert>
        <div>
          <Button onClick={() => router.push(`/runs/${SCENARIO_RUN_ID}`)}>Open the run</Button>
        </div>
      </div>
    );
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (fetching) return;
    if (!id) return setError("Enter a story ID, for example PROJ-118.");
    if (!source) return setError(`"${value.trim()}" is not a story ID. Use a Jira key such as PROJ-118, or an Azure DevOps work item number.`);
    setError(undefined);
    setFetching(true);
    timer.current = window.setTimeout(() => {
      setFetching(false);
      if (id !== SCENARIO_STORY_ID) {
        setError(`We couldn't find ${id} in ${source}. This demo has one story: ${SCENARIO_STORY_ID}.`);
        return;
      }
      ws.goToStage(1);
      router.push(`/runs/${SCENARIO_RUN_ID}`);
    }, 1800);
  };

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 p-6">
      <header className="flex flex-col gap-1">
        <h1 className={text.pageTitle}>New run</h1>
        <p className={text.meta}>Give AAVA a story ID. It fetches the story, then asks you to confirm it.</p>
      </header>

      <form onSubmit={submit} className="flex flex-col gap-4" noValidate>
        <Field data-invalid={error ? true : undefined}>
          <FieldLabel htmlFor="story-id">Story ID</FieldLabel>
          <Input
            id="story-id"
            value={value}
            onChange={(e) => {
              setValue(e.target.value);
              setError(undefined);
            }}
            placeholder="PROJ-118"
            autoComplete="off"
            aria-invalid={error ? true : undefined}
            aria-describedby="story-id-help"
            disabled={fetching}
          />
          <FieldDescription id="story-id-help" className="flex items-center gap-2">
            {source ? (
              <>
                Source detected: <Badge variant="secondary">{source}</Badge>
              </>
            ) : (
              "A Jira key such as PROJ-118, or an Azure DevOps work item number. The source is detected for you."
            )}
          </FieldDescription>
        </Field>

        {error && (
          <Alert variant="destructive" role="alert">
            <CircleAlertIcon />
            <AlertTitle>Couldn&apos;t start the run</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        <div className="flex gap-2">
          <Button type="submit" disabled={fetching}>
            {fetching ? <Spinner /> : <SearchIcon />} {fetching ? `Fetching ${id}...` : "Fetch story"}
          </Button>
          <Button type="button" variant="outline" onClick={() => router.push("/")} disabled={fetching}>
            Cancel
          </Button>
        </div>
      </form>
    </div>
  );
}
