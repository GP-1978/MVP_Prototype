// Types for the sample data. Screens read these through api.ts (getRun / listRuns), never from data.ts.
// When real APIs arrive they return the same shapes, so no screen changes.

export type RunStatus =
  | "story-fetched" // gate 1: confirm the story
  | "choosing-process" // pick one of the ranked matches
  | "running"
  | "paused"
  | "failed" // a node failed (for example a 5xx from the tracker): retry
  | "awaiting-plan" // gate 2: plan approval
  | "awaiting-review" // gate 3: code review
  | "escalated" // gate 4: retries used up
  | "completed"; // gate 5: PR handed off

export interface Story {
  key: string;
  source: "Jira" | "Azure DevOps";
  title: string;
  type: "Story" | "Bug" | "Task";
  labels: string[];
  acceptanceCriteria: string[];
  linkedItems: number;
  attachments: number;
  repo: string;
  /** False when the repository could not be loaded (never silent). */
  grounded: boolean;
  groundingError?: string;
}

export interface ProcessStep {
  name: string;
  /** This step pauses for a human decision. */
  hitl?: boolean;
  /** Added or changed in the latest round of requested changes. */
  changed?: boolean;
}

export interface ProcessDef {
  id: string;
  name: string;
  rationale: string;
  tags: string[];
  steps: ProcessStep[];
}

export interface RunStep {
  name: string;
  status: "done" | "current" | "todo" | "error";
  time?: string;
  note?: string;
  evidence?: string[];
}

export interface ChatMessage {
  id: string;
  role: "agent" | "user";
  text: string;
  time?: string;
}

export interface SourceRef {
  title: string;
  kind?: string;
}

export interface TestCase {
  name: string;
  passed: boolean;
  failure?: string;
}

export interface Guardrail {
  state: "flagged" | "blocked";
  /** Where it applied: story input, generated code, or PR content. */
  where: string;
  reason: string;
}

export interface Attempt {
  n: number;
  summary: string;
}

export interface StackFrameData {
  fn: string;
  file: string;
  line: number;
  column?: number;
  internal?: boolean;
}

export interface PullRequest {
  number: number;
  title: string;
  url: string;
  branch: string;
  /** Was the link and status written back to the tracker story? */
  writeBack: "done" | "failed";
}

export interface Decision {
  gate: string;
  decision: string;
  reason?: string;
  by: string;
  waited: string;
  at: string;
}

export interface StepCost {
  step: string;
  inputTokens: number;
  outputTokens: number;
  costUsd: number;
  seconds: number;
}

export interface RunMetrics {
  durationMin: number;
  inputTokens: number;
  outputTokens: number;
  costUsd: number;
  retries: number;
  firstPass: boolean;
  perStep: StepCost[];
  tools: { name: string; calls: number; failures: number }[];
  grounding: { groundedness: number; relevance: number };
}

export interface Run {
  id: string;
  status: RunStatus;
  /** Which sample journey this run belongs to. */
  scenario: "happy" | "failure";
  story: Story;
  startedAgo: string;
  /** For runs waiting on the person, e.g. "waiting 25 min". */
  waitingSince?: string;
  model: { name: string; version: string };
  /** The chosen process (absent while choosing). */
  process?: ProcessDef;
  /** The ranked matches (while choosing). */
  matches?: ProcessDef[];
  steps: RunStep[];
  /** 0–100. */
  percent: number;
  /** e.g. "Step 4 of 7 · Implement". */
  stepLabel: string;
  activity: { time: string; text: string }[];
  messages: ChatMessage[];
  sources: SourceRef[];
  /** Set when status is "failed". */
  error?: { title: string; detail: string; nextStep: string };
  /** Refinement loop at the plan or review gate: changes used so far and the limit. */
  refinement?: { n: number; max: number };
  /** Set while AAVA is revising after the person asked for changes. */
  revising?: { gate: "plan" | "review"; note: string };
  /** What changed since the last version the person saw (review gate, after a revision). */
  changedSince?: string[];
  /** The plan awaiting approval. */
  plan?: ProcessStep[];
  /** Code review. */
  diffs?: { file: string; diff: string }[];
  tests?: TestCase[];
  buildLog?: string;
  /** A rendered preview URL (UI changes only). */
  previewUrl?: string;
  guardrail?: Guardrail;
  /** Escalation. */
  attempts?: Attempt[];
  stack?: { error: string; message: string; frames: StackFrameData[] };
  /** Handoff. */
  pr?: PullRequest;
  decisions: Decision[];
  metrics?: RunMetrics;
}

export type ConnectionKind = "jira" | "ado" | "github" | "ci";

export interface ConnectionData {
  id: string;
  kind: ConnectionKind;
  name: string;
  detail?: string;
  state: "connected" | "needs-reconnect" | "error" | "not-connected";
  problem?: string;
}
