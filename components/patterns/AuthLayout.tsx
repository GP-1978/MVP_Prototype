import type { ReactNode } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { text } from "@/lib/ui-tokens";
import { ThemeToggle } from "./ThemeToggle";

// Pattern: AuthLayout — a centred card on a plain page, with no sidebar. For sign-in (SSO), the
// "connect your trackers" step and any other page shown before the app shell. Put the form, SSO
// button or connection list in `children`, and the small print in `footer`.
export interface AuthLayoutProps {
  title: string;
  description?: string;
  children: ReactNode;
  footer?: ReactNode;
  appName?: string;
  /** Short brand mark in the rounded square, e.g. "A". */
  appMark?: string;
  /** Card width. "md" suits forms and connection lists. */
  size?: "sm" | "md";
}

export function AuthLayout({ title, description, children, footer, appName = "Design system", appMark, size = "sm" }: AuthLayoutProps) {
  return (
    <div className="relative flex min-h-svh flex-col items-center justify-center gap-6 bg-background p-4 md:p-6">
      <div className="absolute end-4 top-4">
        <ThemeToggle />
      </div>
      <div className="flex items-center gap-2">
        {appMark && <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-sm font-bold text-primary-foreground">{appMark}</span>}
        <span className="text-lg font-semibold">{appName}</span>
      </div>
      <Card className={size === "sm" ? "w-full max-w-sm" : "w-full max-w-xl"}>
        <CardContent className="flex flex-col gap-6">
          <header className="flex flex-col gap-1">
            <h1 className={text.sectionTitle}>{title}</h1>
            {description && <p className={text.meta}>{description}</p>}
          </header>
          {children}
        </CardContent>
      </Card>
      {footer && <div className="max-w-sm text-center text-xs text-muted-foreground">{footer}</div>}
    </div>
  );
}
