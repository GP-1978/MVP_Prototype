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
// Scenario 2 (ask for changes) adds two automatic stages that return to the gate they came from:
//   8 AAVA revises the plan (back to 4)   9 AAVA revises the code (back to 6)
import type { Decision, ProcessDef, ProcessStep, Run, RunStep } from "./types";

export const SCENARIO_RUN_ID = "r-proj-118";
export const SCENARIO_STORY_ID = "PROJ-118";

/** Stages that run by themselves: how many sub-steps, and how long each one shows. */
export const AUTO_STAGES: Record<number, { ticks: number; ms: number }> = {
  3: { ticks: 3, ms: 1400 },
  5: { ticks: 3, ms: 1500 },
};
/** Revising stages: 8 revises the plan, 9 revises the code. */
export const REVISING_STAGES: Record<number, { ticks: number; ms: number; returnTo: number }> = {
  8: { ticks: 2, ms: 1500, returnTo: 4 },
  9: { ticks: 3, ms: 1500, returnTo: 6 },
};
export const LAST_STAGE = 7;
/** At most this many rounds of "ask for changes" at each gate (the process designer sets it). */
export const MAX_CHANGES = 3;

/** What the person asked for at each gate, oldest first. The length is the round number. */
export interface Changes {
  plan: string[];
  review: string[];
}
export const NO_CHANGES: Changes = { plan: [], review: [] };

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

const short = (t: string) => (t.length > 70 ? `${t.slice(0, 67)}...` : t);
const clock = (n: number) => `09:${String(n).padStart(2, "0")}`;

const basePlan: ProcessStep[] = [
  { name: "Make the totals stack under 360px" },
  { name: "Keep the card spacing on tablet", hitl: true },
  { name: "Update the copy" },
  { name: "Write tests for the three layouts" },
];

/** The plan after each round of changes: the first round adds the tablet test, later rounds add the note as a step. */
const planFor = (notes: string[]): ProcessStep[] => [
  ...basePlan,
  ...notes.map((n, i) => ({ name: i === 0 ? "Add a test for the 768 px tablet width" : short(n), changed: i === notes.length - 1 })),
];

const planThread = (notes: string[]): Run["messages"] => [
  { id: "m1", role: "agent", time: "09:05", text: "Here is my plan. It changes one file and adds three tests. Approve it, or tell me what to change." },
  ...notes.flatMap((n, i): Run["messages"] => [
    { id: `u${i}`, role: "user", time: clock(6 + i), text: n },
    {
      id: `a${i}`,
      role: "agent",
      time: clock(6 + i),
      text: i === 0 ? "Done. I added a step to test the 768 px tablet width. Approve it, or tell me what else to change." : "Done. I added that as the last step. Approve it, or tell me what else to change.",
    },
  ]),
];

const reviewThread = (notes: string[]): Run["messages"] => [
  { id: "m1", role: "agent", time: "09:12", text: "The change is ready and every test passes." },
  ...notes.flatMap((n, i): Run["messages"] => [
    { id: `u${i}`, role: "user", time: clock(13 + i), text: n },
    { id: `a${i}`, role: "agent", time: clock(13 + i), text: "Done. I changed the same branch, rebuilt it and re-ran the tests. Everything passes. Look it over again." },
  ]),
];

/** The diff: after a revision the card spacing is wider on larger screens. */
const diffFor = (reviewRounds: number) => (reviewRounds === 0 ? diff : diff.replace('gap-2 sm:grid-cols-2', 'gap-3 sm:grid-cols-2 md:gap-4'));
const changedSinceFor = (notes: string[]): string[] | undefined =>
  notes.length === 0 ? undefined : ["Card spacing is now gap-3, and gap-4 from 768 px", ...(notes.length > 1 ? [`Also: ${short(notes[notes.length - 1])}`] : [])];

const testsFor = (c: Changes) => [
  { name: "stacks totals under 360px", passed: true },
  { name: "keeps spacing on tablet", passed: true },
  { name: "renders the friendly copy", passed: true },
  ...(c.plan.length > 0 ? [{ name: "keeps spacing at 768px", passed: true }] : []),
];

const by = "Alex Sample";
/** Every decision in order; the run shows the first few, depending on where it is. */
const decisionList = (c: Changes): Decision[] => [
  { gate: "Story confirmation", decision: "Confirmed", by, waited: "1 min", at: clock(2) },
  ...c.plan.map((n, i) => ({ gate: "Plan approval", decision: "Changes requested", reason: n, by, waited: "2 min", at: clock(6 + i) })),
  { gate: "Plan approval", decision: "Approved", by, waited: "2 min", at: clock(7 + c.plan.length) },
  ...c.review.map((n, i) => ({ gate: "Code review", decision: "Changes requested", reason: n, by, waited: "3 min", at: clock(14 + c.plan.length + i) })),
  { gate: "Code review", decision: "Approved", by, waited: "3 min", at: clock(15 + c.plan.length + c.review.length) },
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
export function runAt(stage: number, tick = 0, changes: Changes = NO_CHANGES): Run | undefined {
  const p = changes.plan.length;
  const r = changes.review.length;
  const all = decisionList(changes);
  const decisionsAt = (n: number) => all.slice(0, n);
  const plan = planFor(changes.plan);
  const lastPlanNote = changes.plan[p - 1] ?? "";
  const lastReviewNote = changes.review[r - 1] ?? "";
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
        decisions: decisionsAt(1),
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
        decisions: decisionsAt(1),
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
        plan,
        refinement: { n: p, max: MAX_CHANGES },
        sources,
        decisions: decisionsAt(1 + p),
        activity:
          p === 0
            ? [{ time: "09:05", text: "Paused at plan approval" }, { time: "09:03", text: "Finished analysis and design notes" }]
            : [{ time: clock(6 + p), text: `Revised the plan (change ${p} of ${MAX_CHANGES})` }, { time: "09:05", text: "Paused at plan approval" }],
        messages: planThread(changes.plan),
        ...(p > 0 ? { changedSince: [plan[plan.length - 1].name] } : {}),
      };
    case 8: {
      const current = Math.min(tick, 1);
      const doing = ["Reading your note on the plan", "Rewriting the plan with your note"][current];
      return {
        ...base,
        status: "running",
        process: ui,
        steps: steps(2),
        percent: 24 + current * 4,
        stepLabel: `Step 3 of ${ui.steps.length} · Plan (revising)`,
        revising: { gate: "plan", note: lastPlanNote },
        sources,
        decisions: decisionsAt(1 + p),
        activity: [{ time: clock(6 + p), text: doing }, { time: clock(5 + p), text: `You asked for changes to the plan: ${short(lastPlanNote)}` }],
        messages: planThread(changes.plan.slice(0, -1)).concat([{ id: `u${p - 1}`, role: "user", time: clock(5 + p), text: lastPlanNote }]),
      };
    }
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
        decisions: decisionsAt(2 + p),
        activity: [{ time: "09:08", text: doing }, { time: "09:06", text: p > 0 ? `Plan approved after ${p} ${p === 1 ? "change" : "changes"}` : "Plan approved" }],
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
        diffs: [{ file: "src/cart/OrderSummary.tsx", diff: diffFor(r) }],
        tests: testsFor(changes),
        buildLog: "> next build\n✓ Compiled successfully\n✓ Generating static pages (6/6)",
        previewUrl: "/patterns",
        refinement: { n: r, max: MAX_CHANGES },
        changedSince: changedSinceFor(changes.review),
        sources,
        decisions: decisionsAt(2 + p + r),
        activity:
          r === 0
            ? [{ time: "09:12", text: `Ready for your review: build passed, ${testsFor(changes).length} of ${testsFor(changes).length} tests pass` }, { time: "09:09", text: "Build passed on the first attempt" }]
            : [{ time: clock(14 + r), text: `Revised the code (change ${r} of ${MAX_CHANGES}): build and tests pass` }, { time: "09:12", text: "Ready for your review" }],
        messages: reviewThread(changes.review),
      };
    case 9: {
      const current = 3 + Math.min(tick, 2);
      const doing = ["Editing feature/proj-118-order-summary with your note", "Recompiling in Ascendion CI and CD", "Re-running the unit tests"][Math.min(tick, 2)];
      return {
        ...base,
        status: "running",
        process: ui,
        steps: steps(current),
        percent: Math.round(((current + 0.5) / ui.steps.length) * 100),
        stepLabel: `Step ${current + 1} of ${ui.steps.length} · ${ui.steps[current].name} (revising)`,
        revising: { gate: "review", note: lastReviewNote },
        sources,
        decisions: decisionsAt(2 + p + r),
        activity: [{ time: clock(14 + r), text: doing }, { time: clock(13 + r), text: `You asked for changes to the code: ${short(lastReviewNote)}` }],
      };
    }
    case 7:
      return {
        ...base,
        status: "completed",
        process: ui,
        steps: steps(8),
        percent: 100,
        stepLabel: "Completed",
        diffs: [{ file: "src/cart/OrderSummary.tsx", diff: diffFor(r) }],
        tests: testsFor(changes),
        buildLog: "> next build\n✓ Compiled successfully",
        pr: { number: 483, title: "Order summary card, responsive layout", url: "#", branch: "feature/proj-118-order-summary", writeBack: "done" },
        sources,
        decisions: all,
        activity: [{ time: clock(16 + p + r), text: "Opened PR #483 and updated PROJ-118" }, { time: clock(15 + p + r), text: "Code review approved" }],
        metrics: {
          durationMin: 13 + 2 * (p + r),
          inputTokens: 64200 + 9000 * (p + r),
          outputTokens: 15800 + 2500 * (p + r),
          costUsd: Math.round((1.02 + 0.18 * (p + r)) * 100) / 100,
          retries: 0,
          firstPass: true,
          perStep: [],
          tools: [
            { name: "Jira", calls: 3, failures: 0 },
            { name: "GitHub", calls: 7 + r, failures: 0 },
            { name: "CI", calls: 2 + r, failures: 0 },
          ],
          grounding: { groundedness: 0.94, relevance: 0.91 },
        },
      };
    default:
      return undefined;
  }
}
