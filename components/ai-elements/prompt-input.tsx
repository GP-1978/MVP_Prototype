"use client";

import { useRef, useState, type FormEvent, type KeyboardEvent, type ReactElement, type ReactNode } from "react";
import { ArrowUpIcon, ChevronDownIcon, FileIcon, MicIcon, PaperclipIcon, PlugIcon, PlusIcon, XIcon } from "lucide-react";
import { Attachment, AttachmentAction, AttachmentActions, AttachmentContent, AttachmentGroup, AttachmentMedia, AttachmentTitle } from "@/components/ui/attachment";
import { buttonVariants } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupTextarea } from "@/components/ui/input-group";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { useSpeechToText } from "@/hooks/use-speech-to-text";
import { cn } from "@/lib/utils";

// AI Element: PromptInput — the message composer, laid out like Claude / ChatGPT / Gemini:
//
//   ┌──────────────────────────────────────────────────────────┐
//   │ [attachment chips]                                        │
//   │ Message…                                                  │
//   │ [＋]                                [model ▾] [🎤 mic] [↑] │
//   └──────────────────────────────────────────────────────────┘
//
// ONE "+" button on the left holds every add-on, so the bar stays calm and new options stack
// underneath it later: "Add files or photos", your own `menuItems`, and a "Connectors" submenu.
// Hovering any icon button shows a short explainer tooltip.
// Enter sends, Shift+Enter adds a new line. Every extra is optional.
//
// ── Button states ─────────────────────────────────────────────────────────────────────────────
// The bar itself is ONLY dimmed when `disabled` is set. An empty bar is a normal, enabled bar.
//
// Send button
//   inactive  no text and no files   visible, muted, does nothing (aria-disabled), bar stays enabled
//   active    text or files present  filled primary; Enter or click sends
//   sending   `submitting` is true   becomes a Stop button (square); click calls `onStop`
//   disabled  `disabled` is true     greyed out and unclickable, like every other control
// Mic button
//   idle      not recording          ghost
//   listening recording              red, pulsing, aria-pressed; click stops
//   disabled  unsupported browser or `disabled`
// "+" / model   enabled, or disabled together with the bar.
export interface PromptMessage {
  text: string;
  files: File[];
  /** Selected model id, if a model selector is shown. */
  model?: string;
}

export interface PromptModel {
  id: string;
  label: string;
  description?: string;
}

export interface PromptConnector {
  id: string;
  label: string;
  connected: boolean;
}

/** An extra entry in the "+" menu (e.g. "Add a Figma link"). New add-ons go here. */
export interface PromptMenuItem {
  id: string;
  label: string;
  icon?: ReactNode;
  onSelect: () => void;
}

/** Controlled voice input, for a custom speech engine or for showing a state. */
export interface PromptVoice {
  listening: boolean;
  onToggle: () => void;
  /** False shows the mic disabled with an explanation. Default true. */
  supported?: boolean;
}

export interface PromptInputProps {
  onSubmit: (message: PromptMessage) => void;
  /** Called when the Stop button is pressed while `submitting`. */
  onStop?: () => void;
  placeholder?: string;
  /** Text to start with. */
  defaultText?: string;
  /** Small note under the composer, e.g. "Your message answers AAVA's question." */
  note?: string;
  /** Dims and disables the whole bar and every control. */
  disabled?: boolean;
  /** True while a reply is being produced: the send button becomes Stop. */
  submitting?: boolean;
  /** Adds "Add files or photos" to the "+" menu. Default true. */
  allowAttachments?: boolean;
  /** More entries for the "+" menu. */
  menuItems?: PromptMenuItem[];
  /** Adds a "Connectors" submenu to the "+" menu (apps / tools the agent may use). */
  connectors?: PromptConnector[];
  onConnectorChange?: (id: string, connected: boolean) => void;
  onManageConnectors?: () => void;
  /** LLM choices. When set, a model selector appears on the right. */
  models?: PromptModel[];
  model?: string;
  onModelChange?: (id: string) => void;
  /** `true` uses the browser's speech recognition; or pass controlled state. */
  voice?: boolean | PromptVoice;
  /** Accessible name of the text field. */
  label?: string;
}

// Stop glyph. Lucide's SquareIcon fills 18 of 24 units, while ArrowUpIcon spans 14, so a plain
// SquareIcon looks bigger than the arrow it replaces. This one is drawn to the arrow's 14-unit
// extent inside the same 16px box, so Send and Stop read as the same size.
function StopIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" className={cn("size-4", className)}>
      <rect x="5" y="5" width="14" height="14" rx="2.5" />
    </svg>
  );
}

// Explainer tooltip around any button.
function Tip({ label, children }: { label: string; children: ReactElement }) {
  return (
    <Tooltip>
      <TooltipTrigger render={children} />
      <TooltipContent side="top">{label}</TooltipContent>
    </Tooltip>
  );
}

function Mic({ voice, text, setText, disabled }: { voice: true | PromptVoice; text: string; setText: (t: string) => void; disabled?: boolean }) {
  // Hooks may not be conditional, so this tiny component owns the built-in engine.
  const own = useSpeechToText((t) => setText(`${text}${text && !text.endsWith(" ") ? " " : ""}${t.trim()}`));
  const v: PromptVoice = voice === true ? { listening: own.listening, onToggle: own.toggle, supported: own.supported } : voice;
  const supported = v.supported !== false;
  const tip = v.listening ? "Stop voice input" : supported ? "Use voice input" : "Voice input isn't supported in this browser";
  return (
    <Tip label={tip}>
      <InputGroupButton
        size="icon-sm"
        variant="ghost"
        aria-label={tip}
        aria-pressed={v.listening}
        disabled={disabled || !supported}
        onClick={v.onToggle}
        className={cn(v.listening && "bg-destructive/10 text-destructive hover:bg-destructive/15 hover:text-destructive")}
      >
        <span className="relative inline-flex">
        <MicIcon />
        {v.listening && (
          <span aria-hidden="true" className="absolute -top-1 -right-1 flex size-2">
            <span className="absolute inline-flex size-full rounded-full bg-destructive opacity-75 motion-safe:animate-ping" />
            <span className="relative inline-flex size-2 rounded-full bg-destructive" />
          </span>
        )}
      </span>
      </InputGroupButton>
    </Tip>
  );
}

export function PromptInput({
  onSubmit,
  onStop,
  placeholder = "Message…",
  defaultText = "",
  note,
  disabled,
  submitting,
  allowAttachments = true,
  menuItems,
  connectors,
  onConnectorChange,
  onManageConnectors,
  models,
  model,
  onModelChange,
  voice,
  label = "Message",
}: PromptInputProps) {
  const [text, setText] = useState(defaultText);
  const [files, setFiles] = useState<File[]>([]);
  const [ownModel, setOwnModel] = useState(models?.[0]?.id);
  const form = useRef<HTMLFormElement>(null);
  const picker = useRef<HTMLInputElement>(null);

  const hasContent = text.trim().length > 0 || files.length > 0;
  const canSend = !disabled && !submitting && hasContent;
  const activeModel = model ?? ownModel;
  const modelLabel = models?.find((m) => m.id === activeModel)?.label ?? "Model";
  const hasMenu = allowAttachments || Boolean(menuItems?.length) || Boolean(connectors);

  const submit = (e?: FormEvent) => {
    e?.preventDefault();
    if (!canSend) return;
    onSubmit({ text: text.trim(), files, model: activeModel });
    setText("");
    setFiles([]);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      form.current?.requestSubmit();
    }
  };

  return (
    <div className="flex flex-col gap-2">
      <form ref={form} onSubmit={submit}>
        {/* The default input group fades itself when ANY child is disabled; undo that so an empty bar
            (send inactive) still looks enabled. Only `disabled` dims the bar. */}
        <InputGroup className={cn("bg-background! has-disabled:bg-background! has-disabled:opacity-100!", disabled && "bg-muted/50! opacity-60!")}>
          {files.length > 0 && (
            <InputGroupAddon align="block-start">
              <AttachmentGroup className="flex-wrap">
                {files.map((f, i) => (
                  <Attachment key={`${f.name}-${i}`} size="sm">
                    <AttachmentMedia>
                      <FileIcon />
                    </AttachmentMedia>
                    <AttachmentContent>
                      <AttachmentTitle>{f.name}</AttachmentTitle>
                    </AttachmentContent>
                    <AttachmentActions>
                      <AttachmentAction aria-label={`Remove ${f.name}`} disabled={disabled} onClick={() => setFiles((all) => all.filter((_, k) => k !== i))}>
                        <XIcon />
                      </AttachmentAction>
                    </AttachmentActions>
                  </Attachment>
                ))}
              </AttachmentGroup>
            </InputGroupAddon>
          )}
          <InputGroupTextarea
            aria-label={label}
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder={placeholder}
            disabled={disabled}
            rows={2}
            className="p-3"
          />
          <InputGroupAddon align="block-end">
            {/* Left: the single "+" menu */}
            {allowAttachments && (
              <input
                ref={picker}
                type="file"
                multiple
                hidden
                onChange={(e) => {
                  setFiles((all) => [...all, ...Array.from(e.target.files ?? [])]);
                  e.target.value = "";
                }}
              />
            )}
            {hasMenu && (
              <DropdownMenu>
                <Tip label="Add files, connectors and more">
                  <DropdownMenuTrigger
                    disabled={disabled}
                    aria-label="Add files, connectors and more"
                    className={cn(buttonVariants({ variant: "outline", size: "icon-sm" }), "rounded-full border-input")}
                  >
                    <PlusIcon />
                  </DropdownMenuTrigger>
                </Tip>
                <DropdownMenuContent side="top" align="start" className="min-w-60">
                  {allowAttachments && (
                    <DropdownMenuItem onClick={() => picker.current?.click()}>
                      <PaperclipIcon /> Add files or photos
                    </DropdownMenuItem>
                  )}
                  {menuItems?.map((m) => (
                    <DropdownMenuItem key={m.id} onClick={m.onSelect}>
                      {m.icon} {m.label}
                    </DropdownMenuItem>
                  ))}
                  {connectors && (
                    <DropdownMenuSub>
                      <DropdownMenuSubTrigger>
                        <PlugIcon /> Connectors
                      </DropdownMenuSubTrigger>
                      <DropdownMenuSubContent className="min-w-56">
                        <DropdownMenuGroup>
                          <DropdownMenuLabel>Connectors</DropdownMenuLabel>
                          {connectors.map((c) => (
                            <DropdownMenuCheckboxItem key={c.id} checked={c.connected} onCheckedChange={(checked) => onConnectorChange?.(c.id, Boolean(checked))}>
                              {c.label}
                            </DropdownMenuCheckboxItem>
                          ))}
                        </DropdownMenuGroup>
                        {onManageConnectors && (
                          <>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem onClick={onManageConnectors}>Manage connectors…</DropdownMenuItem>
                          </>
                        )}
                      </DropdownMenuSubContent>
                    </DropdownMenuSub>
                  )}
                </DropdownMenuContent>
              </DropdownMenu>
            )}

            <div className="flex-1" />

            {/* Right: model, mic, send / stop */}
            {models && (
              <DropdownMenu>
                <Tip label="Choose a model">
                  <DropdownMenuTrigger
                    disabled={disabled}
                    aria-label={`Model: ${modelLabel}`}
                    className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "min-w-0 gap-1 px-2 text-muted-foreground disabled:opacity-50")}
                  >
                    <span className="max-w-32 truncate max-sm:hidden">{modelLabel}</span>
                    <ChevronDownIcon />
                  </DropdownMenuTrigger>
                </Tip>
                <DropdownMenuContent side="top" align="end" className="min-w-64">
                  <DropdownMenuGroup>
                    <DropdownMenuLabel>Model</DropdownMenuLabel>
                    <DropdownMenuRadioGroup
                      value={activeModel}
                      onValueChange={(v) => {
                        setOwnModel(String(v));
                        onModelChange?.(String(v));
                      }}
                    >
                      {models.map((m) => (
                        <DropdownMenuRadioItem key={m.id} value={m.id}>
                          <span className="flex flex-col">
                            <span>{m.label}</span>
                            {m.description && <span className="text-xs text-muted-foreground">{m.description}</span>}
                          </span>
                        </DropdownMenuRadioItem>
                      ))}
                    </DropdownMenuRadioGroup>
                  </DropdownMenuGroup>
                </DropdownMenuContent>
              </DropdownMenu>
            )}
            {voice && <Mic voice={voice} text={text} setText={setText} disabled={disabled} />}
            {submitting ? (
              <Tip label="Stop generating">
                <InputGroupButton type="button" size="icon-sm" variant="default" className="rounded-full" aria-label="Stop generating" disabled={disabled} onClick={onStop}>
                  <StopIcon />
                </InputGroupButton>
              </Tip>
            ) : (
              <Tip label={canSend ? "Send message" : "Type a message to send"}>
                <InputGroupButton
                  type="submit"
                  size="icon-sm"
                  variant={canSend ? "default" : "secondary"}
                  className={cn("rounded-full", !canSend && !disabled && "cursor-not-allowed text-muted-foreground")}
                  aria-label="Send"
                  // Inactive (empty) uses aria-disabled so the bar still reads as enabled; truly disabled uses `disabled`.
                  aria-disabled={!canSend}
                  disabled={disabled}
                >
                  <ArrowUpIcon />
                </InputGroupButton>
              </Tip>
            )}
          </InputGroupAddon>
        </InputGroup>
      </form>
      {note && <p className="text-xs text-muted-foreground">{note}</p>}
    </div>
  );
}
