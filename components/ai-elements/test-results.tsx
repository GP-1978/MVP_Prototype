import { CheckIcon, FlaskConicalIcon, XIcon } from "lucide-react";
import { CodeBlock, CodeBlockContent } from "@/components/ui/code-block";
import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@/components/ui/trace";

// AI Element: Test Results — a test run with its failures.
// Built on Trace + CodeBlock per https://ui.shadcn.com/docs/ai-elements/base/test-results
export interface TestCase {
  name: string;
  passed: boolean;
  failure?: string;
}

export function TestResults({ tests }: { tests: TestCase[] }) {
  const failed = tests.filter((t) => !t.passed).length;
  return (
    <Trace>
      <TraceCollapsible defaultOpen={failed > 0}>
        <TraceCollapsibleTrigger>
          <TraceLine status={failed > 0 ? "error" : undefined}>
            <TraceIcon>
              <FlaskConicalIcon />
            </TraceIcon>
            <TraceTitle>
              Ran {tests.length} tests{failed > 0 ? `, ${failed} failed` : ", all passed"}
            </TraceTitle>
          </TraceLine>
        </TraceCollapsibleTrigger>
        <TraceCollapsibleContent>
          <Trace>
            {tests.map((t) =>
              t.passed || !t.failure ? (
                <TraceLine key={t.name} status={t.passed ? undefined : "error"}>
                  <TraceIcon>{t.passed ? <CheckIcon /> : <XIcon />}</TraceIcon>
                  <TraceTitle>{t.name}</TraceTitle>
                </TraceLine>
              ) : (
                <TraceCollapsible key={t.name}>
                  <TraceCollapsibleTrigger>
                    <TraceLine status="error">
                      <TraceIcon>
                        <XIcon />
                      </TraceIcon>
                      <TraceTitle>{t.name}</TraceTitle>
                    </TraceLine>
                  </TraceCollapsibleTrigger>
                  <TraceCollapsibleContent>
                    <CodeBlock size="sm">
                      <CodeBlockContent wrap className="max-h-64">
                        {t.failure}
                      </CodeBlockContent>
                    </CodeBlock>
                  </TraceCollapsibleContent>
                </TraceCollapsible>
              ),
            )}
          </Trace>
        </TraceCollapsibleContent>
      </TraceCollapsible>
    </Trace>
  );
}
