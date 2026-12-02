import { CpuIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";

// AI Element: ModelBadge — the model and version a step or run used, for the run record and the PR
// summary (PRD: "the model and version used appear on the run record"). To CHOOSE a model use the
// model menu inside PromptInput.
export function ModelBadge({ name, version, provider }: { name: string; version?: string; provider?: string }) {
  const label = [name, version].filter(Boolean).join(" ");
  return (
    <Badge variant="outline" title={provider ? `${label} · ${provider}` : label}>
      <CpuIcon />
      {label}
    </Badge>
  );
}
