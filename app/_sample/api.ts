// The ONLY way screens read data. Async on purpose, like a real API: when the backend arrives,
// replace the bodies of these functions and no screen changes.
import { connections, runs } from "./data";
import type { ConnectionData, Run } from "./types";

export async function listRuns(): Promise<Run[]> {
  return runs;
}

export async function getRun(id: string): Promise<Run | undefined> {
  return runs.find((r) => r.id === id);
}

export async function listConnections(): Promise<ConnectionData[]> {
  return connections;
}

export type { ConnectionData, Run, RunStatus } from "./types";
