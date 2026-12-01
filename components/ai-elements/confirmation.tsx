import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Item, ItemActions, ItemContent, ItemDescription, ItemMedia, ItemTitle } from "@/components/ui/item";

// AI Element: Confirmation — a human approval gate (approve / deny) before the agent continues.
// Built on Item + Button per https://ui.shadcn.com/docs/ai-elements/base/confirmation
export function Confirmation({
  title,
  description,
  icon,
  onApprove,
  onDeny,
  approveLabel = "Approve",
  denyLabel = "Deny",
}: {
  title: string;
  description?: string;
  icon?: ReactNode;
  onApprove: () => void;
  onDeny: () => void;
  approveLabel?: string;
  denyLabel?: string;
}) {
  return (
    <Item variant="outline" size="sm">
      {icon && <ItemMedia variant="icon">{icon}</ItemMedia>}
      <ItemContent>
        <ItemTitle>{title}</ItemTitle>
        {description && <ItemDescription>{description}</ItemDescription>}
      </ItemContent>
      <ItemActions>
        <Button size="sm" variant="outline" onClick={onDeny}>
          {denyLabel}
        </Button>
        <Button size="sm" onClick={onApprove}>
          {approveLabel}
        </Button>
      </ItemActions>
    </Item>
  );
}
