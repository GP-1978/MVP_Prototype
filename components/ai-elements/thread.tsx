"use client";

import type { ReactNode } from "react";
import { ArrowDownIcon, SparklesIcon } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Bubble, BubbleContent } from "@/components/ui/bubble";
import { Message, MessageAvatar, MessageContent } from "@/components/ui/message";
import { MessageScroller, MessageScrollerButton, MessageScrollerContent, MessageScrollerItem, MessageScrollerProvider, MessageScrollerViewport } from "@/components/ui/message-scroller";
import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/lib/utils";

// AI Element: Thread — the conversation between a person and the agent, ready to use: agent turns on
// the left with an avatar, the person's on the right, a "working" indicator, an empty state and a
// jump-to-latest button. It follows the live end while you are at the bottom. Built on Message,
// Bubble and Message Scroller per https://ui.shadcn.com/docs/ai-elements/base/chat
// Give it a height with `className` (e.g. "h-96") or put it in a flex column; it scrolls inside.
export interface ThreadMessage {
  id: string;
  role: "agent" | "user";
  text: ReactNode;
  /** Name shown above an agent turn, e.g. "AAVA". */
  author?: string;
  /** e.g. "09:41". */
  time?: string;
}

export interface ThreadProps {
  messages: ThreadMessage[];
  /** Default name for agent turns. */
  agentName?: string;
  /** The agent is working on a reply. */
  working?: boolean;
  /** Shown when there are no messages. */
  empty?: ReactNode;
  className?: string;
}

export function Thread({ messages, agentName = "AAVA", working, empty = "No messages yet. Say what you need.", className }: ThreadProps) {
  return (
    <MessageScrollerProvider autoScroll>
      <MessageScroller className={cn("min-h-40", className)}>
        <MessageScrollerViewport>
          <MessageScrollerContent role="log" aria-label="Conversation" aria-live="polite" className="p-1">
            {messages.length === 0 && !working && <p className="m-auto text-center text-sm text-muted-foreground">{empty}</p>}
            {messages.map((m) => (
              <MessageScrollerItem key={m.id} messageId={m.id} scrollAnchor={m.role === "user"}>
                {m.role === "agent" ? (
                  <Message>
                    <MessageAvatar>
                      <Avatar size="sm">
                        <AvatarFallback>
                          <SparklesIcon aria-hidden="true" />
                        </AvatarFallback>
                      </Avatar>
                    </MessageAvatar>
                    <MessageContent>
                      <p className="text-xs text-muted-foreground">
                        {m.author ?? agentName}
                        {m.time && <> · {m.time}</>}
                      </p>
                      <Bubble variant="muted">
                        <BubbleContent>{m.text}</BubbleContent>
                      </Bubble>
                    </MessageContent>
                  </Message>
                ) : (
                  <Message align="end">
                    <MessageContent>
                      {m.time && <p className="self-end text-xs text-muted-foreground">You · {m.time}</p>}
                      <Bubble align="end">
                        <BubbleContent>{m.text}</BubbleContent>
                      </Bubble>
                    </MessageContent>
                  </Message>
                )}
              </MessageScrollerItem>
            ))}
            {working && (
              <div role="status" className="flex items-center gap-2 text-sm text-muted-foreground">
                <Spinner /> {agentName} is working…
              </div>
            )}
          </MessageScrollerContent>
        </MessageScrollerViewport>
        <MessageScrollerButton aria-label="Jump to latest message">
          <ArrowDownIcon />
        </MessageScrollerButton>
      </MessageScroller>
    </MessageScrollerProvider>
  );
}
