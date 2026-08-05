import type { ReactNode } from 'react';
import type { EntgraIconType, EntgraPassthroughProps } from '../../utils/sharedTypes';

export interface EntgraModuleSwitcherModule {
  id: string;
  label: string;
  icon: EntgraIconType;
  /** Per-module accent used for its icon tile and active-state highlight. Falls back to the theme accent. */
  accentColor?: string;
  href?: string;
  onClick?: () => void;
}

export interface EntgraModuleSwitcherProps extends EntgraPassthroughProps {
  modules: EntgraModuleSwitcherModule[];
  /** Highlights this module as the current one. */
  activeModuleId?: string;
  onModuleClick?: (module: EntgraModuleSwitcherModule) => void;
  /** @default 'Switch module' */
  title?: string;
  /** @default 'Manage apps' */
  manageLabel?: string;
  onManageClick?: () => void;

  /** Renders the panel inline with no popover wrapper — use when you already own the dropdown/positioning. @default false */
  disablePopover?: boolean;
  /** Custom trigger element. Defaults to a grid-icon `EntgraIconButton`. Ignored when `disablePopover`. */
  trigger?: ReactNode;
  /** Accessible label for the default trigger button. @default 'Switch module' */
  triggerLabel?: string;

  opened?: boolean;
  defaultOpened?: boolean;
  onOpenChange?: (opened: boolean) => void;
}
