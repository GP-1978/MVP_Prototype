// Scenario 1: the happy path, one story from "story ID in" to "PR handed off".
// Source: the Alpha MVP Scenario PRD (steps 1 to 13 and the HITL checkpoints), see
// design-system/requests/scenario-1-happy-path.md. All content is fake.
//
// The run is one story that moves through STAGES. A person's decision at a gate moves it to the next
// stage; the two "running" stages move on by themselves, one sub-step (tick) at a time.
//   0 nothing yet (empty inbox)        4 plan approval        (HITL gate 2)
//   1 story confirmation (HITL gate 1) 5 code, compile, tests (automatic)
//   2 choose the process               6 code review          (HITL gate 3)
//   3 analysis, design, plan (auto)    7 PR handed off
import type { ProcessDef, Run, RunStep } from "./types";

export const SCENARIO_RUN_ID = "r-proj-118";
export const SCENARIO_STORY_ID = "PROJ-118";

/** Stages that run by themselves: how many sub-steps, and how long each one shows. */
export const AUTO_STAGES: Record<number, { ticks: number; ms: number }> = {
  3: { ticks: 3, ms: 1400 },
  5: { ticks: 3, ms: 1500 },
};
export const LAST_STAGE = 7;

const ui: ProcessDef = {
  id: "ui-builder",
  name: "UI Component Builder",
  rationale: "Matches the story type (UI change), the React tech stack and the small size.",
  tags: ["React", "Story", "Small"],
  steps: [
    { name: "Story analysis" },
    { name: "Design notes" },
    { name: "Plan", hitl: true },
    { name: "Code" },
    { name: "Compile" },
    { name: "Unit tests" },
    { name: "Code review", hitl: true },
    { name: "Open PR" },
  ],
};
const dep: ProcessDef = {
  id: "dep-upgrade",
  name: "Dependency Upgrade",
  rationale: "The story mentions a library change, but it is not labelled as a dependency task.",
  tags: ["Java", ".NET"],
  steps: [{ name: "Scan usages" }, { name: "Propose change", hitl: true }, { name: "Rewrite imports" }, { name: "Run tests" }],
};
const a11y: ProcessDef = {
  id: "a11y-fixer",
  name: "Accessibility Fixer",
  rationale: "Partly matches: the story mentions focus order.",
  tags: ["React", "Bug"],
  steps: [{ name: "Audit" }, { name: "Plan", hitl: true }, { name: "Implement" }, { name: "Verify" }, { name: "Open PR" }],
};

const story = {
  key: SCENARIO_STORY_ID,
  source: "Jira" as const,
  title: "Order summary card, responsive layout",
  type: "Story" as const,
  labels: ["checkout", "ui"],
  acceptanceCriteria: ["The totals stack under 360px.", "The card keeps its spacing on tablet.", "Copy is friendly and short."],
  linkedItems: 2,
  attachments: 1,
  repo: "ascendion/sample-storefront",
  grounded: true,
};

const model = { name: "Claude Sonnet", version: "5.5" };

/** The steps with `current` as the step in progress (everything before it is done). */
const steps = (current: number, waiting?: boolean): RunStep[] =>
  ui.steps.map((s, i) => ({
    name: s.name,
    status: i < current ? "done" : i === current ? "current" : "todo",
    time: i < current ? `${i + 1}:${10 + i * 7}` : undefined,
    note: waiting && i === current ? "Waiting for you" : undefined,
    evidence: i < current ? [`Finished ${s.name.toLowerCase()}`] : undefined,
  }));

const diff = [
  "@@ -1,6 +1,10 @@ export function OrderSummary",
  " import { Card } from \"@/components/ui/card\";",
  " ",
  " export function OrderSummary() {",
  "-  return <Card>Order</Card>;",
  "+  return (",
  "+    <Card className=\"grid gap-2 sm:grid-cols-2\">",
  "+      <p>Items</p>",
  "+      <p>Totals</p>",
  "+    </Card>",
  "+  );",
  " }",
].join("\n");

const decisions = [
  { gate: "Story confirmation", decision: "Confirmed", by: "Alex Sample", waited: "1 min", at: "09:02" },
  { gate: "Plan approval", decision: "Approved", by: "Alex Sample", waited: "2 min", at: "09:06" },
  { gate: "Code review", decision: "Approved", by: "Alex Sample", waited: "3 min", at: "09:13" },
];

const sources = [
  { title: "Coding standards", kind: "Knowledge base" },
  { title: "Architecture notes", kind: "Knowledge base" },
  { title: "src/cart/OrderSummary.tsx", kind: "Repo file" },
];

const base: Run = {
  id: SCENARIO_RUN_ID,
  status: "story-fetched",
  scenario: "happy",
  story,
  startedAgo: "just now",
  model,
  steps: [],
  percent: 0,
  stepLabel: "Confirm the story",
  activity: [],
  messages: [],
  sources: [],
  decisions: [],
};

/** The run as it looks at `stage` (and `tick`, for the automatic stages). Stage 0 has no run. */
export function runAt(stage: number, tick = 0): Run | undefined {
  switch (stage) {
    case 1:
      return {
        ...base,
        waitingSince: "waiting 1 min",
        sources: sources.slice(0, 2),
        activity: [{ time: "09:01", text: "Fetched PROJ-118 from Jira and loaded the repository" }],
        messages: [{ id: "m1", role: "agent", time: "09:01", text: "I fetched the story and loaded the repository. Is this the right one?" }],
      };
    case 2:
      return {
        ...base,
        status: "choosing-process",
        waitingSince: "waiting 1 min",
        matches: [ui, dep, a11y],
        stepLabel: "Choose a process",
        sources: sources.slice(0, 2),
        decisions: decisions.slice(0, 1),
        activity: [
          { time: "09:02", text: "Story confirmed" },
          { time: "09:01", text: "Fetched PROJ-118 from Jira and loaded the repository" },
        ],
      };
    case 3: {
      const current = Math.min(tick, 2);
      const doing = ["Analysing the story", "Writing design notes", "Writing the implementation plan"][current];
      return {
        ...base,
        status: "running",
        process: ui,
        steps: steps(current),
        percent: Math.round(((current + 0.5) / ui.steps.length) * 100),
        stepLabel: `Step ${current + 1} of ${ui.steps.length} · ${ui.steps[current].name}`,
        sources: sources.slice(0, 2),
        decisions: decisions.slice(0, 1),
        activity: [{ time: "09:03", text: doing }, { time: "09:02", text: "Started UI Component Builder" }],
      };
    }
    case 4:
      return {
        ...base,
        status: "awaiting-plan",
        waitingSince: "waiting 2 min",
        process: ui,
        steps: steps(2, true),
        percent: 30,
        stepLabel: `Step 3 of ${ui.steps.length} · Plan`,
        plan: [{ name: "Make the totals stack under 360px" }, { name: "Keep the card spacing on tablet", hitl: true }, { name: "Update the copy" }, { name: "Write tests for the three layouts" }],
        refinement: { n: 0, max: 3 },
        sources,
        decisions: decisions.slice(0, 1),
        activity: [{ time: "09:05", text: "Paused at plan approval" }, { time: "09:03", text: "Finished analysis and design notes" }],
        messages: [{ id: "m1", role: "agent", time: "09:05", text: "Here is my plan. It changes one file and adds three tests. Approve it, or tell me what to change." }],
      };
    case 5: {
      const current = 3 + Math.min(tick, 2);
      const doing = ["Writing the code on feature/proj-118-order-summary", "Compiling in Ascendion CI and CD", "Writing and running the unit tests"][tick] ?? "Running";
      return {
        ...base,
        status: "running",
        process: ui,
        steps: steps(current),
        percent: Math.round(((current + 0.5) / ui.steps.length) * 100),
        stepLabel: `Step ${current + 1} of ${ui.steps.length} · ${ui.steps[current].name}`,
        sources,
        decisions: decisions.slice(0, 2),
        activity: [{ time: "09:08", text: doing }, { time: "09:06", text: "Plan approved" }],
      };
    }
    case 6:
      return {
        ...base,
        status: "awaiting-review",
        waitingSince: "waiting 3 min",
        process: ui,
        steps: steps(6, true),
        percent: 85,
        stepLabel: `Step 7 of ${ui.steps.length} · Code review`,
        diffs: [{ file: "src/cart/OrderSummary.tsx", diff }],
        tests: [
          { name: "stacks totals under 360px", passed: true },
          { name: "keeps spacing on tablet", passed: true },
          { name: "renders the friendly copy", passed: true },
        ],
        buildLog: "> next build\n✓ Compiled successfully\n✓ Generating static pages (6/6)",
        previewUrl: "/patterns",
        sources,
        decisions: decisions.slice(0, 2),
        activity: [{ time: "09:12", text: "Ready for your review: build passed, 3 of 3 tests pass" }, { time: "09:09", text: "Build passed on the first attempt" }],
        messages: [{ id: "m1", role: "agent", time: "09:12", text: "The change is ready and every test passes." }],
      };
    case 7:
      return {
        ...base,
        status: "completed",
        process: ui,
        steps: steps(8),
        percent: 100,
        stepLabel: "Completed",
        diffs: [{ file: "src/cart/OrderSummary.tsx", diff }],
        tests: [
          { name: "stacks totals under 360px", passed: true },
          { name: "keeps spacing on tablet", passed: true },
          { name: "renders the friendly copy", passed: true },
        ],
        buildLog: "> next build\n✓ Compiled successfully",
        pr: { number: 483, title: "Order summary card, responsive layout", url: "#", branch: "feature/proj-118-order-summary", writeBack: "done" },
        sources,
        decisions,
        activity: [{ time: "09:14", text: "Opened PR #483 and updated PROJ-118" }, { time: "09:13", text: "Code review approved" }],
        metrics: {
          durationMin: 13,
          inputTokens: 64200,
          outputTokens: 15800,
          costUsd: 1.02,
          retries: 0,
          firstPass: true,
          perStep: [],
          tools: [
            { name: "Jira", calls: 3, failures: 0 },
            { name: "GitHub", calls: 7, failures: 0 },
            { name: "CI", calls: 2, failures: 0 },
          ],
          grounding: { groundedness: 0.94, relevance: 0.91 },
        },
      };
    default:
      return undefined;
  }
}
