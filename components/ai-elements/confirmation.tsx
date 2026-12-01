import type { ComponentProps, ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Item, ItemActions, ItemContent, ItemDescription, ItemMedia, ItemTitle } from "@/components/ui/item";

// AI Element: Confirmation — a human decision gate before the agent continues.
// Built on Item + Button per https://ui.shadcn.com/docs/ai-elements/base/confirmation
// Pass `actions` for any number of choices (approve / request changes / stop, or
// fix manually / retry / stop). `onApprove` / `onDeny` remain as a two-button shortcut.
export interface ConfirmationAction {
  label: string;
  onClick: () => void;
  variant?: ComponentProps<typeof Button>["variant"];
}

export function Confirmation({
  title,
  description,
  icon,
  actions,
  onApprove,
  onDeny,
  approveLabel = "Approve",
  denyLabel = "Deny",
}: {
  title: string;
  description?: string;
  icon?: ReactNode;
  actions?: ConfirmationAction[];
  onApprove?: () => void;
  onDeny?: () => void;
  approveLabel?: string;
  denyLabel?: string;
}) {
  const buttons: ConfirmationAction[] =
    actions ??
    [
      ...(onDeny ? [{ label: denyLabel, onClick: onDeny, variant: "outline" as const }] : []),
      ...(onApprove ? [{ label: approveLabel, onClick: onApprove }] : []),
    ];
  return (
    <Item variant="outline" size="sm">
      {icon && <ItemMedia variant="icon">{icon}</ItemMedia>}
      <ItemContent>
        <ItemTitle>{title}</ItemTitle>
        {description && <ItemDescription>{description}</ItemDescription>}
      </ItemContent>
      <ItemActions>
        {buttons.map((b) => (
          <Button key={b.label} size="sm" variant={b.variant ?? "default"} onClick={b.onClick}>
            {b.label}
          </Button>
        ))}
      </ItemActions>
    </Item>
  );
}
