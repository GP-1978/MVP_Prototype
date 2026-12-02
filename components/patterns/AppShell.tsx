"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "./ThemeToggle";

export interface NavItem {
  label: string;
  /** Route link. Omit for in-page navigation and use `onClick` + `active`. */
  href?: string;
  onClick?: () => void;
  /** Override the active state (otherwise active when `href` matches the current path). */
  active?: boolean;
  icon?: ReactNode;
  /** Attention pill on the right (e.g. 6 items need you). */
  badge?: string | number;
  /** Quiet muted count on the right (e.g. 12 tasks). */
  count?: string | number;
}

// Pass `nav` from each product's screens; the default only links the reference page.
const DEFAULT_NAV: NavItem[] = [{ label: "Design system", href: "/patterns" }];

export interface AppShellProps {
  children: ReactNode;
  nav?: NavItem[];
  appName?: string;
  /** Free content for the sidebar body. When set, it replaces the `nav` list. */
  sidebarContent?: ReactNode;
  /** Short brand mark in a rounded square before the name, e.g. "A". */
  appMark?: string;
  /** Primary action under the brand row, e.g. a "New chat" button. */
  headerAction?: ReactNode;
  /** Bottom of the sidebar, typically <ProfileMenu />. */
  footer?: ReactNode;
  /** Extra controls in the top bar, left of the theme toggle. Ignored when `topBar` is false. */
  topBarActions?: ReactNode;
  /** Default true. False removes the top bar: the collapse button and theme toggle move into the sidebar's brand row. */
  topBar?: boolean;
  /** Default true. Set false for full-height layouts such as MasterDetailLayout. */
  padded?: boolean;
}

export function AppShell({
  children,
  nav = DEFAULT_NAV,
  appName = "Design System",
  sidebarContent,
  appMark,
  headerAction,
  footer,
  topBarActions,
  topBar = true,
  padded = true,
}: AppShellProps) {
  const pathname = usePathname();
  return (
    <SidebarProvider>
      <Sidebar collapsible="icon">
        <SidebarHeader>
          <div className="flex items-center gap-2 px-1 py-1 group-data-[collapsible=icon]:flex-col group-data-[collapsible=icon]:px-0">
            {appMark && (
              <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-primary text-xs font-bold text-primary-foreground">
                {appMark}
              </span>
            )}
            <span className="text-base font-semibold group-data-[collapsible=icon]:hidden">{appName}</span>
            {!topBar && (
              <>
                <div className="flex-1 group-data-[collapsible=icon]:hidden" />
                <div className="group-data-[collapsible=icon]:hidden">
                  <ThemeToggle />
                </div>
                <SidebarTrigger aria-label="Toggle navigation" />
              </>
            )}
          </div>
          {headerAction}
        </SidebarHeader>
        <SidebarContent>
          {sidebarContent ?? (
          <SidebarGroup>
            <SidebarGroupContent>
              <SidebarMenu>
                {nav.map((item) => {
                  const active = item.active ?? (item.href ? pathname === item.href : false);
                  return (
                    <SidebarMenuItem key={item.label}>
                      <SidebarMenuButton
                        isActive={active}
                        tooltip={item.label}
                        render={item.href ? <Link href={item.href} /> : <button type="button" onClick={item.onClick} />}
                      >
                        {item.icon}
                        <span>{item.label}</span>
                      </SidebarMenuButton>
                      {item.badge !== undefined && (
                        <SidebarMenuBadge className="h-5 min-w-5 justify-center rounded-full bg-primary px-1.5 text-primary-foreground!">
                          {item.badge}
                        </SidebarMenuBadge>
                      )}
                      {item.count !== undefined && item.badge === undefined && (
                        <SidebarMenuBadge className="text-muted-foreground">{item.count}</SidebarMenuBadge>
                      )}
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
          )}
        </SidebarContent>
        {footer && <SidebarFooter>{footer}</SidebarFooter>}
        <SidebarRail />
      </Sidebar>
      <SidebarInset className={cn(!padded && "h-svh min-h-0")}>
        {!topBar && (
          // Phones: the sidebar is off-canvas, so keep a slim bar with its toggle.
          <div className="flex h-12 shrink-0 items-center gap-2 border-b px-3 md:hidden">
            <SidebarTrigger aria-label="Open navigation" />
            {appMark && (
              <span className="flex size-6 items-center justify-center rounded-md bg-primary text-xs font-bold text-primary-foreground">
                {appMark}
              </span>
            )}
            <span className="font-semibold">{appName}</span>
          </div>
        )}
        {topBar && (
          <header className="flex h-14 shrink-0 items-center gap-2 border-b px-4">
            <SidebarTrigger aria-label="Toggle navigation" />
            <div className="flex-1" />
            {topBarActions}
            <ThemeToggle />
          </header>
        )}
        <div className={cn("min-w-0 flex-1", padded ? "p-4 md:p-6" : "flex min-h-0 flex-col")}>{children}</div>
      </SidebarInset>
    </SidebarProvider>
  );
}
