import type { ReactNode } from 'react';
import type { EntgraIconType, EntgraPassthroughProps } from '../../utils/sharedTypes';

export interface EntgraMenuItem {
  value: string;
  label: ReactNode;
  icon?: EntgraIconType;
  /** Renders the item in danger red (e.g. "Delete"). @default false */
  danger?: boolean;
  disabled?: boolean;
}

export type EntgraMenuEntry = EntgraMenuItem | { divider: true };

export type EntgraDropdownMenuPosition = 'bottom-start' | 'bottom-end' | 'bottom' | 'top-start' | 'top-end' | 'top';

export interface EntgraDropdownMenuProps extends EntgraPassthroughProps {
  /** Menu items, in display order. Use `{ divider: true }` between groups. */
  items: EntgraMenuEntry[];
  onSelect?: (value: string) => void;
  /** Custom trigger element. Defaults to a bordered button reading `triggerLabel`. */
  trigger?: ReactNode;
  /** Label for the default trigger button. Ignored when `trigger` is set. @default 'Actions' */
  triggerLabel?: ReactNode;
  /** Leading icon for the default trigger button. */
  icon?: EntgraIconType;
  /** @default 'bottom-start' */
  position?: EntgraDropdownMenuPosition;
  /** Controlled open state. */
  opened?: boolean;
  onOpenChange?: (opened: boolean) => void;
  /** Dropdown panel width in px. @default 210 */
  width?: number;
  'aria-label'?: string;
}
