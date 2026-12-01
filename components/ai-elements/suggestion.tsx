import { Button } from "@/components/ui/button";

// AI Element: Suggestion — short one-click prompts / replies.
// Built on Button per https://ui.shadcn.com/docs/ai-elements/base/suggestion
export function Suggestions({ items, onPick }: { items: string[]; onPick: (value: string) => void }) {
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Suggested replies">
      {items.map((s) => (
        <Button key={s} variant="outline" size="sm" className="rounded-full" onClick={() => onPick(s)}>
          {s}
        </Button>
      ))}
    </div>
  );
}
