import type { ReactNode } from 'react';
import type { EntgraIconType, EntgraPassthroughProps } from '../../utils/sharedTypes';

export interface EntgraSidebarChildItem {
  id: string;
  label: string;
  icon?: EntgraIconType;
  badge?: ReactNode;
  href?: string;
  onClick?: () => void;
}

export interface EntgraSidebarItem {
  id: string;
  label: string;
  icon?: EntgraIconType;
  badge?: ReactNode;
  href?: string;
  onClick?: () => void;
  /** Presence of `children` turns this item into a collapsible group instead of a direct link — one level of nesting. */
  children?: EntgraSidebarChildItem[];
}

export interface EntgraSidebarProps extends EntgraPassthroughProps {
  /** Full custom brand lockup override — replaces the default logo-tile + name/tagline. */
  brand?: ReactNode;
  /** Letter shown in the default logo tile. @default 'E' */
  brandInitial?: string;
  brandName: string;
  brandTagline?: string;

  items: EntgraSidebarItem[];

  /** Id of the currently active link (top-level or nested child). */
  activeId?: string;
  defaultActiveId?: string;
  onActiveChange?: (id: string) => void;

  /** Ids of currently expanded groups. */
  expandedIds?: string[];
  defaultExpandedIds?: string[];
  onExpandedChange?: (ids: string[]) => void;

  /** Folds the rail to a ~76px icon strip. */
  collapsed?: boolean;
  defaultCollapsed?: boolean;
  onCollapsedChange?: (collapsed: boolean) => void;
  /** Shows the pinned collapse toggle at the bottom. @default true */
  collapsible?: boolean;
  /** @default 'Collapse' */
  collapseLabel?: string;

  /** Viewport width in px below which the rail becomes a slide-in drawer behind a hamburger top bar. @default 900 */
  breakpoint?: number;
  mobileOpen?: boolean;
  defaultMobileOpen?: boolean;
  onMobileOpenChange?: (open: boolean) => void;

  /** Fires for both top-level links and nested child links, after the item's own `onClick`. */
  onNavigate?: (item: EntgraSidebarItem | EntgraSidebarChildItem) => void;
}
