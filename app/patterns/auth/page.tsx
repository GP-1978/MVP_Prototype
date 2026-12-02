"use client";

import { useState } from "react";
import { GitBranchIcon, ServerIcon, ShieldCheckIcon, TicketIcon } from "lucide-react";
import { AuthLayout, ConnectionStatus, type Connection } from "@/components/patterns";
import { Button } from "@/components/ui/button";

// Reference: AuthLayout for the two pre-app steps. Step 1 sign in with SSO; step 2 confirm the
// connections a run needs. Sample content only.
const initial: Connection[] = [
  { id: "jira", name: "Jira", detail: "PROJ · 3 projects", state: "connected", icon: <TicketIcon /> },
  { id: "ado", name: "Azure DevOps", state: "needs-reconnect", problem: "Your access expired. Reconnect to fetch stories.", icon: <TicketIcon /> },
  { id: "github", name: "GitHub", detail: "Read and write on ascendion/aava", state: "connected", icon: <GitBranchIcon /> },
  { id: "ci", name: "Ascendion CI/CD", state: "not-connected", detail: "Builds and tests run here.", icon: <ServerIcon /> },
];

export default function AuthExample() {
  const [step, setStep] = useState<"signin" | "connect">("signin");
  const [conns, setConns] = useState(initial);
  const ready = conns.every((c) => c.state === "connected");

  if (step === "signin") {
    return (
      <AuthLayout
        appName="AAVA"
        appMark="A"
        title="Sign in"
        description="Use your company account."
        footer="By signing in you agree to your organisation's acceptable-use policy."
      >
        <Button size="lg" className="w-full" onClick={() => setStep("connect")}>
          <ShieldCheckIcon /> Continue with SSO
        </Button>
      </AuthLayout>
    );
  }
  return (
    <AuthLayout
      appName="AAVA"
      appMark="A"
      size="md"
      title="Connect your tools"
      description="AAVA needs these to fetch your stories, read the repository and run builds."
    >
      <ConnectionStatus connections={conns} onAction={(id) => setConns((all) => all.map((c) => (c.id === id ? { ...c, state: "connected", problem: undefined } : c)))} />
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm text-muted-foreground">{ready ? "All connected." : "Connect every tool to continue."}</p>
        <Button disabled={!ready}>Continue</Button>
      </div>
    </AuthLayout>
  );
}
