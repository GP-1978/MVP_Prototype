import { cn } from "@/lib/utils";

// Determinate circular progress (0–100). Inherits its colour from the text colour
// (text-primary by default), so it works inside chips, buttons and list rows.
// Sizes: sm (16px, inline in text/chips) · md (24px, default, rows and headers) · lg (32px, empty/hero spots).
const sizes = { sm: "size-4", md: "size-6", lg: "size-8" } as const;
export type ProgressRingSize = keyof typeof sizes;

export interface ProgressRingProps extends Omit<React.ComponentProps<"svg">, "children"> {
  /** 0–100. */
  value: number;
  size?: ProgressRingSize;
  /** Accessible label, e.g. "Step 4 of 7". */
  label?: string;
}

export function ProgressRing({ value, size = "md", label = "Progress", className, ...props }: ProgressRingProps) {
  const clamped = Math.min(100, Math.max(0, value));
  const stroke = 3;
  const radius = 12 - stroke / 2;
  const circumference = 2 * Math.PI * radius;
  return (
    <svg
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(clamped)}
      viewBox="0 0 24 24"
      className={cn("shrink-0 text-primary", sizes[size], className)}
      {...props}
    >
      <circle cx="12" cy="12" r={radius} fill="none" stroke="currentColor" strokeOpacity={0.2} strokeWidth={stroke} />
      <circle
        cx="12"
        cy="12"
        r={radius}
        fill="none"
        stroke="currentColor"
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={circumference * (1 - clamped / 100)}
        transform="rotate(-90 12 12)"
      />
    </svg>
  );
}
