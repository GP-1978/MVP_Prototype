// The docs navigation. ONE component = ONE entry = ONE page (/patterns/<slug>).
// To document a new component: add an entry here, a demo in a _docs module, and map it in pages.tsx.
export interface DocItem {
  slug: string;
  title: string;
  description: string;
}
export interface DocGroup {
  group: string;
  items: DocItem[];
}

export const docsNav: DocGroup[] = [
  {
    group: "Foundations",
    items: [
      { slug: "tokens", title: "Tokens", description: "Colours, radius and type that every component reads. Change them once in app/globals.css." },
      { slug: "icons", title: "Icons", description: "Lucide icons and the two sizes they come in." },
      { slug: "spacing", title: "Spacing & hierarchy", description: "The spacing tiers, type roles and icon sizes that keep related components looking alike." },
    ],
  },
  {
    group: "Components",
    items: [
      { slug: "button", title: "Button", description: "Variants, sizes and icon-only buttons." },
      { slug: "form-controls", title: "Form controls", description: "Input, textarea, checkbox and switch, with labels." },
      { slug: "tabs", title: "Tabs", description: "Switch between views in the same place." },
      { slug: "badge-avatar", title: "Badge & avatar", description: "Status chips and people." },
      { slug: "feedback", title: "Feedback & loading", description: "Alerts, toasts, skeletons and spinners." },
      { slug: "progress-ring", title: "Progress ring", description: "Determinate circular progress in three sizes." },
    ],
  },
  {
    group: "AI elements",
    items: [
      { slug: "prompt-input", title: "Prompt input", description: "The message composer: + menu, model, voice, send." },
      { slug: "plan", title: "Plan", description: "The steps an agent plans to take, and how far it has got." },
      { slug: "run-timeline", title: "Run timeline", description: "Every step of a run with time, note and expandable evidence." },
      { slug: "confirmation", title: "Confirmation", description: "A human decision gate with any number of actions." },
      { slug: "suggestions", title: "Suggestions", description: "One-click replies." },
      { slug: "terminal", title: "Terminal", description: "A command's output, for build and CI logs." },
      { slug: "test-results", title: "Test results", description: "A test run with its failures." },
      { slug: "diff-view", title: "Diff view", description: "A code change, side by side or inline, like the VS Code diff editor." },
      { slug: "code-editor", title: "Code editor", description: "Edit a changed file in the review panel: line comments, quick fix, save to branch." },
      { slug: "sources", title: "Sources", description: "The knowledge-base sources an answer was grounded on, and retrieval failures." },
      { slug: "stack-trace", title: "Stack trace", description: "A failed step with its stack frames, for the escalation gate." },
      { slug: "model-badge", title: "Model badge", description: "The model and version a step or run used." },
      { slug: "thread", title: "Thread", description: "The conversation with the agent: turns, working indicator, jump to latest." },
    ],
  },
  {
    group: "Layout",
    items: [
      { slug: "app-shell", title: "App shell", description: "The collapsible sidebar frame with slots for nav, header action and profile." },
      { slug: "workspace-layout", title: "Workspace layout", description: "Four cells: sidebar, inbox, conversation, collapsible context panel." },
      { slug: "master-detail", title: "Master-detail layout", description: "List, detail and an optional context cell, resizable." },
      { slug: "side-panel", title: "Side panel", description: "The collapsible context pane, with or without tabs." },
      { slug: "page-header", title: "Page header", description: "Title, eyebrow, meta line, back link and actions." },
      { slug: "profile-menu", title: "Profile menu", description: "Avatar and name with a menu, for the sidebar footer." },
      { slug: "section-header", title: "Section header", description: "The heading over a group of rows, with a hint and an action." },
      { slug: "auth-layout", title: "Auth layout", description: "A centred card with no sidebar, for sign-in and connecting tools." },
    ],
  },
  {
    group: "Pages & states",
    items: [
      { slug: "list-page", title: "List page", description: "A table with loading, empty and error built in." },
      { slug: "detail-page", title: "Detail page", description: "One record as label and value pairs." },
      { slug: "field-list", title: "Field list", description: "Label and value pairs, stacked or inline." },
      { slug: "form-page", title: "Form page", description: "Create, edit and sign-in forms with submit states." },
      { slug: "empty-error", title: "Empty & error states", description: "Standalone empty and error blocks." },
    ],
  },
  {
    group: "Workflow",
    items: [
      { slug: "inbox-row", title: "Inbox row", description: "One row of the inbox, by status." },
      { slug: "decision-card", title: "Decision card", description: "The frame for every human-in-the-loop gate." },
      { slug: "play-bar", title: "Play bar", description: "Step through waiting items one at a time." },
      { slug: "activity-list", title: "Activity list", description: "A newest-first log, one line each." },
      { slug: "preview-frame", title: "Preview frame", description: "A rendered preview with a desktop, tablet and phone switch." },
      { slug: "process-match-card", title: "Process match card", description: "A ranked agentic-process match with its steps and approval gates." },
      { slug: "run-controls", title: "Run controls", description: "Pause, resume, kill and retry for a run, with what is offered in each status." },
      { slug: "connection-status", title: "Connection status", description: "Whether Jira, Azure DevOps, GitHub and CI are connected, and how to fix them." },
      { slug: "run-chip", title: "Run chip", description: "The header pill for run progress or opening a panel." },
      { slug: "run-card", title: "Run card", description: "What a running item shows: the current step, a progress bar and controls." },
    ],
  },
  {
    group: "Data",
    items: [
      { slug: "metric-tile", title: "Metric tile", description: "One number with its label and change, for run and cost metrics." },
      { slug: "chart", title: "Chart", description: "Bar and line charts on the chart tokens, with a legend, tooltip and data table." },
    ],
  },
  {
    group: "Recipes",
    items: [
      { slug: "new-run-sheet", title: "New run sheet", description: "The dialog to start a run: prompt, link, attach, Cancel and Start." },
      { slug: "inbox-furniture", title: "Inbox top and bottom", description: "Date, greeting, tabs with counts, section header and the completed footer." },
      { slug: "context-chips", title: "Context chips", description: "What the agent looked at, as chips that open a panel." },
      { slug: "story-id-entry", title: "Story ID entry", description: "Enter a story ID; the source is detected; fetching and error states." },
      { slug: "story-confirmation", title: "Story confirmation", description: "Gate 1: the fetched story, grounding status and failed retrieval." },
      { slug: "process-library", title: "Process library search", description: "Browse or search the process library when no ranked match fits." },
      { slug: "guardrail-alert", title: "Guardrail alert", description: "A guardrail result: flagged or blocked, with reason and where it applied." },
      { slug: "loop-counters", title: "Loop counters", description: "Refinement and retry counts against their limit of 3." },
      { slug: "pr-handoff", title: "PR handoff", description: "The last gate: PR link, summary, results, decisions and tracker write-back." },
      { slug: "audit-trail", title: "Audit trail", description: "Who approved what at each gate, how long it waited, and why." },
    ],
  },
];

export const allDocs: (DocItem & { group: string })[] = docsNav.flatMap((g) => g.items.map((i) => ({ ...i, group: g.group })));
