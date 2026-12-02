"use client";

import { ArrowRightIcon, CircleAlertIcon, PlusIcon, Trash2Icon } from "lucide-react";
import { toast } from "sonner";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Spinner } from "@/components/ui/spinner";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Variant } from "./shared";

export function ButtonDoc() {
  return (
    <div className="flex flex-col gap-8">
      <Variant label="Variants">
        <div className="flex flex-wrap gap-2">
          <Button>Default</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive">Destructive</Button>
          <Button variant="link">Link</Button>
        </div>
      </Variant>
      <Variant label="Sizes with an icon — xs 14px icon, everything else 16px">
        <div className="flex flex-wrap items-center gap-2">
          <Button size="xs"><PlusIcon /> Extra small</Button>
          <Button size="sm"><PlusIcon /> Small</Button>
          <Button><PlusIcon /> Default</Button>
          <Button size="lg"><PlusIcon /> Large</Button>
        </div>
      </Variant>
      <Variant label="Icon-only (always give an aria-label)">
        <div className="flex flex-wrap items-center gap-2">
          <Button size="icon-xs" variant="outline" aria-label="Add"><PlusIcon /></Button>
          <Button size="icon-sm" variant="outline" aria-label="Add"><PlusIcon /></Button>
          <Button size="icon" variant="outline" aria-label="Add"><PlusIcon /></Button>
          <Button size="icon-lg" variant="outline" aria-label="Add"><PlusIcon /></Button>
        </div>
      </Variant>
      <Variant label="States">
        <div className="flex flex-wrap items-center gap-2">
          <Button disabled>Disabled</Button>
          <Button variant="outline" disabled>Disabled</Button>
          <Button disabled><Spinner /> Saving</Button>
          <Button variant="destructive"><Trash2Icon /> Delete</Button>
          <Button variant="outline">Next <ArrowRightIcon /></Button>
        </div>
      </Variant>
    </div>
  );
}

export function FormControlsDoc() {
  return (
    <div className="grid gap-8 md:grid-cols-2">
      <Variant label="Text input with label and help">
        <Field>
          <FieldLabel htmlFor="d-name">Full name</FieldLabel>
          <Input id="d-name" placeholder="Type here" />
          <FieldDescription>Shown on your profile.</FieldDescription>
        </Field>
      </Variant>
      <Variant label="Disabled input">
        <Field>
          <FieldLabel htmlFor="d-dis">Email</FieldLabel>
          <Input id="d-dis" value="alex@example.com" disabled readOnly />
        </Field>
      </Variant>
      <Variant label="Invalid input">
        <Field>
          <FieldLabel htmlFor="d-inv">Story ID</FieldLabel>
          <Input id="d-inv" aria-invalid defaultValue="PRJ123" />
          <FieldDescription>Use the format PROJ-123.</FieldDescription>
        </Field>
      </Variant>
      <Variant label="Textarea">
        <Field>
          <FieldLabel htmlFor="d-msg">Message</FieldLabel>
          <Textarea id="d-msg" placeholder="Write a message…" />
        </Field>
      </Variant>
      <Variant label="Checkbox and switch">
        <div className="flex flex-col gap-3">
          <label className="flex items-center gap-2 text-sm"><Checkbox defaultChecked /> Checked</label>
          <label className="flex items-center gap-2 text-sm"><Checkbox /> Unchecked</label>
          <label className="flex items-center gap-2 text-sm"><Checkbox disabled /> Disabled</label>
          <label className="flex items-center gap-2 text-sm"><Switch defaultChecked /> On</label>
          <label className="flex items-center gap-2 text-sm"><Switch /> Off</label>
        </div>
      </Variant>
    </div>
  );
}

export function TabsDoc() {
  return (
    <div className="flex flex-col gap-8">
      <Variant label="Default (segmented)">
        <Tabs defaultValue="a">
          <TabsList>
            <TabsTrigger value="a">Run</TabsTrigger>
            <TabsTrigger value="b">Context</TabsTrigger>
            <TabsTrigger value="c">Code</TabsTrigger>
          </TabsList>
          <TabsContent value="a">Run content</TabsContent>
          <TabsContent value="b">Context content</TabsContent>
          <TabsContent value="c">Code content</TabsContent>
        </Tabs>
      </Variant>
      <Variant label="Line">
        <Tabs defaultValue="a">
          <TabsList variant="line">
            <TabsTrigger value="a">Actions</TabsTrigger>
            <TabsTrigger value="b">In progress</TabsTrigger>
            <TabsTrigger value="c">Queued</TabsTrigger>
          </TabsList>
          <TabsContent value="a">Actions content</TabsContent>
          <TabsContent value="b">In progress content</TabsContent>
          <TabsContent value="c">Queued content</TabsContent>
        </Tabs>
      </Variant>
      <Variant label="With counts">
        <Tabs defaultValue="a">
          <TabsList>
            <TabsTrigger value="a">Actions <Badge>6</Badge></TabsTrigger>
            <TabsTrigger value="b">In progress <Badge variant="secondary">4</Badge></TabsTrigger>
          </TabsList>
        </Tabs>
      </Variant>
    </div>
  );
}

export function BadgeAvatarDoc() {
  return (
    <div className="flex flex-col gap-8">
      <Variant label="Badge variants">
        <div className="flex flex-wrap items-center gap-2">
          <Badge>Default</Badge>
          <Badge variant="secondary">Secondary</Badge>
          <Badge variant="outline">Outline</Badge>
          <Badge variant="destructive">Destructive</Badge>
        </div>
      </Variant>
      <Variant label="Badge with icon (14px)">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="outline"><CircleAlertIcon /> Needs review</Badge>
        </div>
      </Variant>
      <Variant label="Avatar sizes">
        <div className="flex flex-wrap items-center gap-4">
          <Avatar size="sm"><AvatarFallback>AS</AvatarFallback></Avatar>
          <Avatar><AvatarFallback>AS</AvatarFallback></Avatar>
          <Avatar size="lg"><AvatarFallback>AS</AvatarFallback></Avatar>
        </div>
      </Variant>
    </div>
  );
}

export function FeedbackDoc() {
  return (
    <div className="flex flex-col gap-8">
      <Variant label="Alerts">
        <div className="flex flex-col gap-4">
          <Alert>
            <CircleAlertIcon />
            <AlertTitle>Heads up</AlertTitle>
            <AlertDescription>Every save is confirmed.</AlertDescription>
          </Alert>
          <Alert variant="destructive">
            <CircleAlertIcon />
            <AlertTitle>Something went wrong</AlertTitle>
            <AlertDescription>We couldn&apos;t reach the server. Try again.</AlertDescription>
          </Alert>
        </div>
      </Variant>
      <Variant label="Toast (sonner)">
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" onClick={() => toast("Saved", { description: "Every save is confirmed." })}>Show toast</Button>
          <Button variant="outline" onClick={() => toast.error("Couldn't save")}>Show error toast</Button>
        </div>
      </Variant>
      <Variant label="Loading">
        <div className="flex flex-col gap-3">
          <Skeleton className="h-8 w-full" />
          <Skeleton className="h-8 w-2/3" />
          <span className="inline-flex items-center gap-2 text-sm text-muted-foreground"><Spinner /> Loading…</span>
        </div>
      </Variant>
    </div>
  );
}
