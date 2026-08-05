import type { ReactNode } from 'react';
import type { EntgraIconType, EntgraPassthroughProps } from '../../utils/sharedTypes';
import type { EntgraBreadcrumbItem } from '../EntgraBreadCrumb/types';

export type { EntgraBreadcrumbItem };

export interface EntgraHeaderUser {
  name: string;
  /** Shown under the name in the trigger, and — if `email` is absent — nowhere else. */
  role?: string;
  email?: string;
  /** 1-2 letter initials for the avatar fallback; derived from `name` if omitted. */
  initials?: string;
  avatarSrc?: string;
}

export interface EntgraHeaderMenuItem {
  id: string;
  label: ReactNode;
  icon?: EntgraIconType;
  /** @default 'default' */
  tone?: 'default' | 'danger';
  /** Renders a divider above this item. */
  dividerBefore?: boolean;
  onClick?: () => void;
}

export interface EntgraGlobalHeaderProps extends EntgraPassthroughProps {
  /** Full custom brand lockup override — replaces the default logo-tile + name. */
  brand?: ReactNode;
  /** Letter shown in the default logo tile. @default 'A' */
  brandInitial?: string;
  brandName: string;
  /** Optional breadcrumb rendered next to the brand. */
  breadcrumbItems?: EntgraBreadcrumbItem[];

  searchValue?: string;
  onSearchChange?: (value: string) => void;
  onSearchSubmit?: (value: string) => void;
  /** @default 'Navigate me to…' */
  searchPlaceholder?: string;
  /** Hides the search field entirely. @default true */
  showSearch?: boolean;

  /** Hides the Create button. @default true */
  showCreate?: boolean;
  /** @default 'Create' */
  createLabel?: string;
  onCreateClick?: () => void;

  /** Hides the language action icon. @default true */
  showLanguage?: boolean;
  onLanguageClick?: () => void;

  /** Hides the notifications action icon. @default true */
  showNotifications?: boolean;
  /** Shows the unread dot on the notifications icon. @default false */
  hasUnreadNotifications?: boolean;
  onNotificationsClick?: () => void;

  /** Hides the settings action icon. @default true */
  showSettings?: boolean;
  onSettingsClick?: () => void;

  /** Extra action content inserted before the account menu (after the built-in icons). */
  extraActions?: ReactNode;

  user: EntgraHeaderUser;
  /** Defaults to Change Password / Usage / Full Screen Mode / Start UI Tour / Logout. */
  menuItems?: EntgraHeaderMenuItem[];
  onMenuItemClick?: (id: string) => void;
}

export interface EntgraPageHeaderProps extends EntgraPassthroughProps {
  breadcrumbItems?: EntgraBreadcrumbItem[];
  title: ReactNode;
  description?: ReactNode;
  /** Page-scoped actions (Refresh, Download CSV, primary…). Keep only one primary button. */
  actions?: ReactNode;
}
