import type { ReactNode } from 'react';
import type { EntgraIconType, EntgraPassthroughProps } from '../../utils/sharedTypes';

export interface EntgraContextMenuAction {
  id: string;
  label: ReactNode;
  icon?: EntgraIconType;
  /** Display-only hint, e.g. `'⌘D'` or `'⌫'`. */
  shortcut?: string;
  onSelect?: () => void;
  disabled?: boolean;
  /** Visually sets the action apart (red), for irreversible actions. Usually the last item. */
  destructive?: boolean;
}

export type EntgraContextMenuEntry = EntgraContextMenuAction | { type: 'divider' };

export interface EntgraContextMenuProps extends EntgraPassthroughProps {
  children: ReactNode;
  items: EntgraContextMenuEntry[];
  /**
   * Which interactions open the menu. `'contextMenu'` = right-click.
   * `'click'` = also open on a plain left click (useful for touch, but only
   * opt in if the wrapped content doesn't need its own click handler).
   * @default ['contextMenu']
   */
  openOn?: Array<'contextMenu' | 'click'>;
  opened?: boolean;
  onOpenChange?: (opened: boolean) => void;
}
