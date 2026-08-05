import type { EntgraIconType, EntgraPassthroughProps } from '../../utils/sharedTypes';

export interface EntgraCommandItem {
  id: string;
  label: string;
  /** Column/section this command is listed under, e.g. "Recent", "Actions". */
  group?: string;
  icon?: EntgraIconType;
  /** Display-only hint, e.g. `'⌘N'`. */
  shortcut?: string;
  /** Extra terms matched against the query in addition to `label`. */
  keywords?: string[];
  onSelect?: () => void;
}

export interface EntgraCommandPaletteProps extends EntgraPassthroughProps {
  items: EntgraCommandItem[];

  open?: boolean;
  onOpenChange?: (open: boolean) => void;

  /** @default 'Search or jump to…' */
  placeholder?: string;
  /** @default 'No results' */
  emptyLabel?: string;

  /** Renders the visible "Search or jump to…" trigger button. @default true */
  showTrigger?: boolean;

  /** Plays `playEntgraSound('notify')` when the palette opens. @default true */
  withSound?: boolean;

  /** Disables the global ⌘K / Ctrl+K listener. @default false */
  disableShortcut?: boolean;
}
