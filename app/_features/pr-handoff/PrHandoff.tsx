"use client";

import { CircleAlertIcon, CircleCheckIcon, ExternalLinkIcon, GitPullRequestIcon } from "lucide-react";
import { toast } from "sonner";
import { EmptyState, FieldList } from "@/components/patterns";
import { Sources } from "@/components/ai-elements";
import { Alert, AlertAction, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Item, ItemContent, ItemDescription, ItemGroup, ItemTitle } from "@/components/ui/item";
import { text } from "@/lib/ui-tokens";
import type { Run } from "@/app/_sample/api";

// C5 PR handed off (PRD steps 12 and 13). Task P1-E. Shown for status: completed.
// The PR is open and AAVA has stopped. Review and merge stay with the person, outside AAVA.
export function PrHandoff({ run }: { run: Run }) {
  const pr = run.pr;
  if (!pr) {
    return <EmptyState title="No pull request yet" description="The pull request link appears here once AAVA has opened it." />;
  }
  const tests = run.tests ?? [];
  const failed = tests.filter((t) => !t.passed).length;

  return (
    <div className="flex flex-col gap-4">
      <Alert role="status">
        <CircleCheckIcon />
        <AlertTitle>
          Pull request #{pr.number} is open
        </AlertTitle>
        <AlertDescription>AAVA has stopped. Review and merge it in your repository: AAVA never merges.</AlertDescription>
        <AlertAction>
          <Button size="sm" nativeButton={false} render={<a href={pr.url} target="_blank" rel="noreferrer" />}>
            <GitPullRequestIcon /> Open the PR <ExternalLinkIcon />
          </Button>
        </AlertAction>
      </Alert>

      {pr.writeBack === "done" ? (
        <p className={`flex items-center gap-2 ${text.meta}`}>
          <CircleCheckIcon className="size-4" /> The PR link and status were written back to {run.story.key} in {run.story.source}.
        </p>
      ) : (
        <Alert variant="destructive" role="alert">
          <CircleAlertIcon />
          <AlertTitle>Couldn&apos;t update {run.story.key}</AlertTitle>
          <AlertDescription>The PR is open, but its link was not written to the story. Add it by hand, or try again.</AlertDescription>
          <AlertAction>
            <Button size="sm" variant="outline" onClick={() => toast("Trying again...")}>
              Try again
            </Button>
          </AlertAction>
        </Alert>
      )}

      <Card>
        <CardContent className="flex flex-col gap-4">
          <h2 className={text.sectionTitle}>Summary</h2>
          <FieldList
            layout="inline"
            fields={[
              { label: "Story", value: `${run.story.key} · ${run.story.title}` },
              { label: "Branch", value: <code>{pr.branch}</code> },
              { label: "Process used", value: run.process?.name ?? "None" },
              { label: "Model", value: `${run.model.name} ${run.model.version}` },
              { label: "Build", value: "Passed on the first attempt" },
              { label: "Tests", value: tests.length === 0 ? "None ran" : failed > 0 ? `${failed} of ${tests.length} fail` : `All ${tests.length} pass` },
              { label: "Changed files", value: run.diffs?.length ?? 0 },
            ]}
          />
          <section className="flex flex-col gap-2" aria-label="Sources used">
            <h3 className={text.groupTitle}>Sources used</h3>
            <Sources sources={run.sources} />
          </section>
        </CardContent>
      </Card>

      <section className="flex flex-col gap-3" aria-label="Your decisions">
        <h2 className={text.sectionTitle}>Your decisions</h2>
        {run.decisions.length === 0 ? (
          <p className={text.meta}>No decisions were recorded.</p>
        ) : (
          <ItemGroup>
            {run.decisions.map((d, i) => (
              <Item key={`${d.gate}-${i}`} variant="outline" size="sm">
                <ItemContent>
                  <ItemTitle>
                    {d.gate}: {d.decision}
                  </ItemTitle>
                  <ItemDescription>
                    {d.by} · {d.at} · waited {d.waited}
                    {d.reason ? ` · ${d.reason}` : ""}
                  </ItemDescription>
                </ItemContent>
              </Item>
            ))}
          </ItemGroup>
        )}
      </section>
    </div>
  );
}
