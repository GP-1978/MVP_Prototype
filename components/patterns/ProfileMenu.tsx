"use client";

import { ChevronsUpDownIcon } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

// Pattern: ProfileMenu — avatar + name that opens a menu (Settings, Sign out ...).
// Place it in AppShell's `footer`. Collapses to just the avatar when the sidebar is an icon rail.
export interface ProfileMenuItem {
  label: string;
  onSelect: () => void;
  /** Draw a divider above this item. */
  separated?: boolean;
}

export function ProfileMenu({ name, items }: { name: string; items: ProfileMenuItem[] }) {
  const initials = name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={`Profile and settings for ${name}`}
        className="flex w-full items-center gap-2 rounded-md p-2 text-left text-sm outline-none hover:bg-sidebar-accent focus-visible:ring-2 focus-visible:ring-sidebar-ring"
      >
        <Avatar size="sm">
          <AvatarFallback>{initials}</AvatarFallback>
        </Avatar>
        <span className="min-w-0 flex-1 truncate group-data-[collapsible=icon]:hidden">{name}</span>
        <ChevronsUpDownIcon className="size-4 text-muted-foreground group-data-[collapsible=icon]:hidden" />
      </DropdownMenuTrigger>
      <DropdownMenuContent side="top" align="start" className="min-w-48">
        {items.map((item) => (
          <div key={item.label}>
            {item.separated && <DropdownMenuSeparator />}
            <DropdownMenuItem onClick={item.onSelect}>{item.label}</DropdownMenuItem>
          </div>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
