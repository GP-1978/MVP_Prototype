// The ONLY way screens read data. Async on purpose, like a real API: when the backend arrives,
// replace the bodies of these functions and no screen changes.
import { runAt, SCENARIO_RUN_ID } from "./journey";
import { connections } from "./later-scenarios";
import type { ConnectionData, Run } from "./types";

// Scenario 1 only (see journey.ts). The run changes as the person decides, so the live version of it
// is held by the workspace frame (`runAt(stage, tick)`); these functions give its starting point.
export async function listRuns(): Promise<Run[]> {
  return [runAt(1)!];
}

export async function getRun(id: string): Promise<Run | undefined> {
  return id === SCENARIO_RUN_ID ? runAt(1) : undefined;
}

export async function listConnections(): Promise<ConnectionData[]> {
  return connections;
}

export type { ConnectionData, Run, RunStatus } from "./types";
