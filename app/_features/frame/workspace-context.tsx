"use client";

import { createContext, useContext } from "react";

// State of the right-hand context panel, shared by the frame and any screen (header chips open it
// on a tab; the panel's own buttons close or widen it). Provided by WorkspaceFrame.
export interface WorkspaceState {
  panelOpen: boolean;
  setPanelOpen: (open: boolean) => void;
  panelWide: boolean;
  setPanelWide: (wide: boolean | ((w: boolean) => boolean)) => void;
  /** "run" | "context" | "code" */
  panelTab: string;
  setPanelTab: (tab: string) => void;
  /** Open the panel on a tab, or close it if that tab is already showing. */
  togglePanelTab: (tab: string) => void;
  /** Inbox state lives here because the list remounts when the layout changes (a run opens, the panel appears). */
  inboxTab: string;
  setInboxTab: (tab: string) => void;
  /** Play mode: index into the runs waiting on the person, or null when off. */
  playIndex: number | null;
  setPlayIndex: (index: number | null) => void;
  /** Controls the person used on a run this session (pause, retry, kill). Sample data is never changed. */
  runStatus: Record<string, "running" | "paused" | "failed" | "killed">;
  setRunStatus: (id: string, status: "running" | "paused" | "failed" | "killed") => void;
}

const WorkspaceContext = createContext<WorkspaceState | null>(null);

export const WorkspaceProvider = WorkspaceContext.Provider;

export function useWorkspace(): WorkspaceState {
  const value = useContext(WorkspaceContext);
  if (!value) throw new Error("useWorkspace must be used inside the workspace layout");
  return value;
}
