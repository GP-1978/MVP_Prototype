"use client";

import type { ReactNode } from "react";
import {
  AppShell,
  DetailPage,
  EmptyState,
  ErrorState,
  FormPage,
  ListPage,
  PageHeader,
} from "@/components/patterns";
import {
  Alert,
  Avatar,
  Box,
  Button,
  Checkbox,
  Chip,
  FormControlLabel,
  LucidePlus,
  LucideSearch,
  LucideSettings,
  LucideTrash,
  MuiAdd,
  MuiDelete,
  MuiSearch,
  MuiSettings,
  Skeleton,
  Stack,
  Switch,
  TextField,
  Typography,
  tw,
} from "@/components/ui";

// Reference-only sample rows (this page documents the design system; it is not product data).
const sample = [
  { id: "1", name: "Sample item one", type: "Type A", status: "Active" },
  { id: "2", name: "Sample item two", type: "Type B", status: "Draft" },
];
type Row = (typeof sample)[number];
const columns = [
  { header: "Name", render: (r: Row) => r.name },
  { header: "Type", render: (r: Row) => r.type },
  { header: "Status", render: (r: Row) => <Chip size="small" label={r.status} /> },
];

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <Box component="section" id={id} sx={{ mb: 6 }}>
      <Typography variant="h2" component="h2" sx={{ mb: 2 }}>
        {title}
      </Typography>
      <Box sx={{ border: 1, borderColor: "divider", borderRadius: 1, p: 3, bgcolor: "background.paper" }}>
        {children}
      </Box>
    </Box>
  );
}

const swatches = [
  ["primary", "bg-primary text-primary-foreground"],
  ["secondary", "bg-secondary text-secondary-foreground"],
  ["destructive", "bg-destructive text-destructive-foreground"],
  ["success", "bg-success text-background"],
  ["warning", "bg-warning text-background"],
  ["info", "bg-info text-background"],
  ["card", "bg-card text-foreground border border-border"],
  ["background", "bg-background text-foreground border border-border"],
];

export default function PatternsPage() {
  return (
    <AppShell>
      <PageHeader
        title="Design system"
        subtitle="Single reference for tokens, icons, Material components, Tailwind components and page patterns. Toggle light/dark in the top bar."
      />

      <Section id="tokens" title="Tokens (shared by Material and Tailwind)">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {swatches.map(([name, cls]) => (
            <div key={name} className={`rounded-md p-4 text-sm font-semibold ${cls}`}>
              {name}
            </div>
          ))}
        </div>
        <Stack spacing={1} sx={{ mt: 3 }}>
          <Typography variant="h1">Heading 1</Typography>
          <Typography variant="h2">Heading 2</Typography>
          <Typography variant="h3">Heading 3</Typography>
          <Typography>Body text</Typography>
          <Typography color="text.secondary">Secondary text</Typography>
        </Stack>
      </Section>

      <Section id="icons" title="Icons (Material + Lucide)">
        <Stack direction="row" spacing={3} sx={{ alignItems: "center", flexWrap: "wrap" }}>
          <MuiAdd /> <MuiSearch /> <MuiSettings /> <MuiDelete />
          <LucidePlus /> <LucideSearch /> <LucideSettings /> <LucideTrash />
        </Stack>
      </Section>

      <Section id="material" title="Material UI components">
        <Stack spacing={2}>
          <Stack direction="row" spacing={1} sx={{ flexWrap: "wrap" }}>
            <Button variant="contained">Contained</Button>
            <Button variant="outlined">Outlined</Button>
            <Button variant="text">Text</Button>
            <Button variant="contained" color="error">Destructive</Button>
          </Stack>
          <TextField label="Text field" />
          <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
            <FormControlLabel control={<Checkbox defaultChecked />} label="Checkbox" />
            <FormControlLabel control={<Switch />} label="Switch" />
            <Chip label="Chip" />
            <Avatar>A</Avatar>
          </Stack>
          <Alert severity="info">Info alert</Alert>
          <Skeleton variant="rounded" height={32} />
        </Stack>
      </Section>

      <Section id="tailwind" title="Tailwind components">
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap gap-2">
            <tw.Button>Primary</tw.Button>
            <tw.Button variant="secondary">Secondary</tw.Button>
            <tw.Button variant="outline">Outline</tw.Button>
            <tw.Button variant="ghost">Ghost</tw.Button>
            <tw.Button variant="destructive">Destructive</tw.Button>
          </div>
          <tw.Input label="Text input" placeholder="Type here" />
          <div className="flex flex-wrap gap-2">
            <tw.Badge>Neutral</tw.Badge>
            <tw.Badge tone="primary">Primary</tw.Badge>
            <tw.Badge tone="success">Success</tw.Badge>
            <tw.Badge tone="warning">Warning</tw.Badge>
            <tw.Badge tone="destructive">Destructive</tw.Badge>
          </div>
          <tw.Alert tone="warning">Tailwind alert</tw.Alert>
          <tw.Card>Tailwind card</tw.Card>
          <tw.Skeleton className="h-8 w-full" />
        </div>
      </Section>

      <Typography variant="h2" component="h2" sx={{ mb: 2 }}>
        Patterns
      </Typography>
      <Section id="listpage" title="ListPage (data / loading / empty / error)">
        <Stack spacing={4}>
          <ListPage title="Data" columns={columns} rows={sample} getRowId={(r) => r.id} />
          <ListPage title="Loading" columns={columns} rows={[]} getRowId={(r: Row) => r.id} loading />
          <ListPage title="Empty" columns={columns} rows={[]} getRowId={(r: Row) => r.id} emptyTitle="Nothing here yet" emptyDescription="Create your first item." />
          <ListPage title="Error" columns={columns} rows={[]} getRowId={(r: Row) => r.id} error="Something went wrong." onRetry={() => {}} />
        </Stack>
      </Section>
      <Section id="detailpage" title="DetailPage">
        <DetailPage title="Item title" subtitle="Subtitle" fields={[{ label: "Label", value: "Value" }, { label: "Status", value: "Active" }]} />
      </Section>
      <Section id="formpage" title="FormPage">
        <FormPage title="Form title" onSubmit={() => {}} onCancel={() => {}}>
          <TextField label="Field one" />
          <TextField label="Field two" />
        </FormPage>
      </Section>
      <Section id="states" title="EmptyState / ErrorState">
        <EmptyState title="No results" description="Try changing your filters." action={<Button variant="outlined">Clear filters</Button>} />
        <ErrorState message="Something went wrong." onRetry={() => {}} />
      </Section>
    </AppShell>
  );
}
