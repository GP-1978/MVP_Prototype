import type { ReactNode } from "react";
import { ButtonDoc, BadgeAvatarDoc, FeedbackDoc, FormControlsDoc, TabsDoc } from "./basics";
import { ConfirmationDoc, PlanDoc, SuggestionsDoc, TerminalDoc, TestResultsDoc } from "./ai";
import {
  AuditTrailDoc,
  ContextChipsDoc,
  GuardrailAlertDoc,
  InboxFurnitureDoc,
  LoopCountersDoc,
  NewRunSheetDoc,
  PrHandoffDoc,
  ProcessLibraryDoc,
  RunCardDoc,
  RunChipDoc,
  SectionHeaderDoc,
  StoryConfirmationDoc,
  StoryIdEntryDoc,
} from "./recipes";
import { CodeEditorDoc } from "./editor";
import { AuthLayoutDoc, ConnectionStatusDoc, RunControlsDoc, ThreadDoc } from "./small";
import { ChartDoc, MetricTileDoc, ModelBadgeDoc, ProcessMatchCardDoc, SourcesDoc, StackTraceDoc } from "./extras";
import { IconsDoc, SpacingDoc, TokensDoc } from "./foundations";
import {
  ActivityListDoc,
  DecisionCardDoc,
  DetailPageDoc,
  DiffViewDoc,
  FieldListDoc,
  FormPageDoc,
  InboxRowDoc,
  ListPageDoc,
  MasterDetailDoc,
  PreviewFrameDoc,
  ProgressRingDoc,
  PromptInputDoc,
  RunTimelineDoc,
  StatesDoc,
} from "./generated";
import { AppShellDoc, PageHeaderDoc, PlayBarDoc, ProfileMenuDoc, SidePanelDoc, WorkspaceLayoutDoc } from "./workflow";

// slug → demo content. Keep in step with nav.ts.
export const pages: Record<string, () => ReactNode> = {
  tokens: () => <TokensDoc />,
  icons: () => <IconsDoc />,
  spacing: () => <SpacingDoc />,

  button: () => <ButtonDoc />,
  "form-controls": () => <FormControlsDoc />,
  tabs: () => <TabsDoc />,
  "badge-avatar": () => <BadgeAvatarDoc />,
  feedback: () => <FeedbackDoc />,
  "progress-ring": () => <ProgressRingDoc />,

  "prompt-input": () => <PromptInputDoc />,
  plan: () => <PlanDoc />,
  "run-timeline": () => <RunTimelineDoc />,
  confirmation: () => <ConfirmationDoc />,
  suggestions: () => <SuggestionsDoc />,
  terminal: () => <TerminalDoc />,
  "test-results": () => <TestResultsDoc />,
  "diff-view": () => <DiffViewDoc />,
  "code-editor": () => <CodeEditorDoc />,
  sources: () => <SourcesDoc />,
  "stack-trace": () => <StackTraceDoc />,
  "model-badge": () => <ModelBadgeDoc />,
  thread: () => <ThreadDoc />,

  "app-shell": () => <AppShellDoc />,
  "workspace-layout": () => <WorkspaceLayoutDoc />,
  "master-detail": () => <MasterDetailDoc />,
  "side-panel": () => <SidePanelDoc />,
  "page-header": () => <PageHeaderDoc />,
  "profile-menu": () => <ProfileMenuDoc />,
  "auth-layout": () => <AuthLayoutDoc />,
  "section-header": () => <SectionHeaderDoc />,

  "list-page": () => <ListPageDoc />,
  "detail-page": () => <DetailPageDoc />,
  "field-list": () => <FieldListDoc />,
  "form-page": () => <FormPageDoc />,
  "empty-error": () => <StatesDoc />,

  "inbox-row": () => <InboxRowDoc />,
  "decision-card": () => <DecisionCardDoc />,
  "play-bar": () => <PlayBarDoc />,
  "activity-list": () => <ActivityListDoc />,
  "preview-frame": () => <PreviewFrameDoc />,
  "process-match-card": () => <ProcessMatchCardDoc />,
  "run-controls": () => <RunControlsDoc />,
  "connection-status": () => <ConnectionStatusDoc />,
  "run-chip": () => <RunChipDoc />,
  "run-card": () => <RunCardDoc />,

  "new-run-sheet": () => <NewRunSheetDoc />,
  "inbox-furniture": () => <InboxFurnitureDoc />,
  "context-chips": () => <ContextChipsDoc />,
  "story-id-entry": () => <StoryIdEntryDoc />,
  "story-confirmation": () => <StoryConfirmationDoc />,
  "process-library": () => <ProcessLibraryDoc />,
  "guardrail-alert": () => <GuardrailAlertDoc />,
  "loop-counters": () => <LoopCountersDoc />,
  "pr-handoff": () => <PrHandoffDoc />,
  "audit-trail": () => <AuditTrailDoc />,

  "metric-tile": () => <MetricTileDoc />,
  chart: () => <ChartDoc />,
};
