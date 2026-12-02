// Visual-hierarchy and spacing standards shared by every component and doc page.
// Related components use the same role, so they read as the same level of importance.
// (Documented, with live examples, on /patterns/spacing.)

/** Type roles. Pick the role, not ad-hoc sizes. */
export const text = {
  /** Page title (one per page). */
  pageTitle: "text-2xl font-semibold tracking-tight",
  /** Panel / section title. */
  sectionTitle: "text-lg font-semibold",
  /** Title of a small group (e.g. "Activity"). */
  groupTitle: "text-sm font-semibold",
  /** Title of a row or card item. */
  itemTitle: "text-sm font-medium",
  /** Normal body text. */
  body: "text-sm",
  /** Secondary text under a title. */
  meta: "text-sm text-muted-foreground",
  /** Smallest supporting text. */
  caption: "text-xs text-muted-foreground",
  /** Small label above a title (kind of card, page eyebrow, variation label). */
  eyebrow: "text-xs font-medium uppercase tracking-wide text-muted-foreground",
} as const;

/** Spacing tiers (4px grid). Use these and nothing in between. */
export const space = {
  /** Compact controls, toolbars, chips: gap 8px, padding 12px. */
  tight: { gap: "gap-2", pad: "p-3" },
  /** Default inside cards, rows and panels: gap 16px, padding 16px. */
  default: { gap: "gap-4", pad: "p-4" },
  /** Page sections and doc panels: gap 24px, padding 24px. */
  roomy: { gap: "gap-6", pad: "p-6" },
} as const;

/**
 * Icon sizes.
 *  default 16px — buttons, menu items, row leading icons, tabs, alerts, trace lines, rings "sm"
 *  compact 14px — only inside xs controls and text-xs captions (badges, source lines, copy buttons)
 *  Anything bigger (24px / 32px) is an illustration or ring, never an icon inside a control.
 */
export const icon = {
  default: "size-4",
  compact: "size-3.5",
} as const;
