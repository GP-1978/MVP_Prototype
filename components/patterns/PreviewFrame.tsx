"use client";

import { useEffect, useState } from "react";
import { ExternalLinkIcon, MonitorIcon, SmartphoneIcon, TabletIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { cn } from "@/lib/utils";
import { EmptyState } from "./EmptyState";

// Pattern: PreviewFrame — the rendered UI of a change (PRD step 11), shown in a framed iframe
// with a viewport switch (desktop / tablet / phone) and an "open in new tab" link.
// `src` is a URL of the rendered app (e.g. a branch preview). Without `src` it shows an empty state.
type Viewport = "desktop" | "tablet" | "phone";
const widths: Record<Viewport, string> = { desktop: "w-full", tablet: "w-full max-w-3xl", phone: "w-full max-w-sm" };

export interface PreviewFrameProps {
  src?: string;
  title: string;
  className?: string;
}

export function PreviewFrame({ src, title, className }: PreviewFrameProps) {
  const [viewport, setViewport] = useState<Viewport>("desktop");
  const [loaded, setLoaded] = useState(false);

  // The iframe can finish loading before React attaches onLoad (server-rendered page), so also
  // check when the element mounts. Cross-origin frames cannot be inspected, so hide the skeleton
  // after a short timeout as a fallback.
  const frameRef = (el: HTMLIFrameElement | null) => {
    if (!el || loaded) return;
    try {
      if (el.contentDocument?.readyState === "complete") setLoaded(true);
    } catch {
      /* cross-origin: rely on onLoad / the timeout */
    }
  };
  useEffect(() => {
    if (!src) return;
    const timer = setTimeout(() => setLoaded(true), 3000);
    return () => clearTimeout(timer);
  }, [src]);

  if (!src) {
    return <EmptyState title="No preview yet" description="A rendered preview appears here once the change is built." />;
  }

  const options: { value: Viewport; label: string; icon: React.ReactNode }[] = [
    { value: "desktop", label: "Desktop", icon: <MonitorIcon /> },
    { value: "tablet", label: "Tablet", icon: <TabletIcon /> },
    { value: "phone", label: "Phone", icon: <SmartphoneIcon /> },
  ];

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <div className="flex items-center justify-between gap-2">
        <ToggleGroup
          aria-label="Preview size"
          value={[viewport]}
          onValueChange={(v) => v[0] && setViewport(v[0] as Viewport)}
          variant="outline"
          size="sm"
          spacing={0}
        >
          {options.map((o) => (
            <ToggleGroupItem key={o.value} value={o.value} aria-label={o.label}>
              {o.icon}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        <Button variant="ghost" size="sm" render={<a href={src} target="_blank" rel="noreferrer" />}>
          <ExternalLinkIcon /> Open in new tab
        </Button>
      </div>
      <div className="flex justify-center overflow-hidden rounded-lg border bg-muted p-2">
        <div className={cn("relative h-120 overflow-hidden rounded-md border bg-background transition-[max-width]", widths[viewport])}>
          {!loaded && <Skeleton className="absolute inset-0 h-full w-full" aria-label="Loading preview" />}
          <iframe
            ref={frameRef}
            key={src}
            src={src}
            title={title}
            onLoad={() => setLoaded(true)}
            sandbox="allow-scripts allow-forms allow-same-origin"
            className="h-full w-full"
          />
        </div>
      </div>
    </div>
  );
}
