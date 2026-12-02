"use client";

import type { ReactNode } from "react";
import { CircleCheckIcon, CircleXIcon, PlugIcon, TriangleAlertIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from "@/components/ui/item";

// Pattern: ConnectionStatus — the integrations a run depends on (Jira, Azure DevOps, GitHub, CI) and
// whether each one works. Used at sign-in ("AAVA confirms your Jira / ADO connection and repo access")
// and in Settings → Connected trackers. Status is always an icon AND words, never colour alone, and an
// action is offered whenever the person can fix it.
export type ConnectionState = "connected" | "needs-reconnect" | "error" | "not-connected";

export interface Connection {
  id: string;
  name: string;
  /** What it is connected to, e.g. "PROJ · 3 projects" or "Read and write on ascendion/aava". */
  detail?: string;
  state: ConnectionState;
  /** Why it is not working, in plain language. Shown for needs-reconnect and error. */
  problem?: string;
  /** Leading icon for the integration. */
  icon?: ReactNode;
}

const states: Record<ConnectionState, { label: string; icon: ReactNode; action?: string; variant: "outline" | "destructive" | "secondary" }> = {
  connected: { label: "Connected", icon: <CircleCheckIcon />, variant: "outline" },
  "needs-reconnect": { label: "Needs reconnecting", icon: <TriangleAlertIcon />, action: "Reconnect", variant: "secondary" },
  error: { label: "Error", icon: <CircleXIcon />, action: "Retry", variant: "destructive" },
  "not-connected": { label: "Not connected", icon: <PlugIcon />, action: "Connect", variant: "secondary" },
};

export function ConnectionStatus({ connections, onAction }: { connections: Connection[]; onAction?: (id: string, state: ConnectionState) => void }) {
  return (
    <ItemGroup>
      {connections.map((c) => {
        const s = states[c.state];
        return (
          <Item key={c.id} variant="outline" size="sm">
            {c.icon && <ItemMedia variant="icon">{c.icon}</ItemMedia>}
            <ItemContent>
              <ItemTitle>{c.name}</ItemTitle>
              {(c.problem && c.state !== "connected" ? c.problem : c.detail) && <ItemDescription>{c.problem && c.state !== "connected" ? c.problem : c.detail}</ItemDescription>}
            </ItemContent>
            <ItemActions>
              <Badge variant={s.variant}>
                {s.icon}
                {s.label}
              </Badge>
              {s.action && (
                <Button size="sm" variant="outline" onClick={() => onAction?.(c.id, c.state)}>
                  {s.action}
                </Button>
              )}
            </ItemActions>
          </Item>
        );
      })}
    </ItemGroup>
  );
}
