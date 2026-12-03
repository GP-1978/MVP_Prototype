import { Placeholder } from "../_shared/Placeholder";

// Task P3-B. Route: /settings/trackers (inside the workspace frame; reuses the connection list from /connect).
export function TrackerSettings() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 p-6">
      <Placeholder task="P3-B" title="Settings: connected trackers" folder="app/_features/access/" builds={["The same connection list as /connect, inside the workspace", "Reconnect and retry actions"]} />
    </div>
  );
}
