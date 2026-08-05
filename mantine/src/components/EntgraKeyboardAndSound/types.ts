import type { EntgraPassthroughProps } from '../../utils/sharedTypes';

/* ---------- useEntgraKeyboardShortcuts ---------- */

/**
 * Map of combo string → handler. A combo is `+`-joined modifiers followed by
 * the key, e.g. `'mod+k'`, `'shift+mod+p'`, `'escape'`, `'/'`. `'mod'` means
 * Cmd on Mac and Ctrl elsewhere.
 */
export type EntgraKeyboardBindings = Record<string, (event: KeyboardEvent) => void>;

export interface EntgraKeyboardShortcutsOptions {
  /** Turn all bindings off without unmounting the hook. @default true */
  enabled?: boolean;
}

/* ---------- EntgraSoundToggle ---------- */

export interface EntgraSoundToggleProps extends EntgraPassthroughProps {
  label?: string;
  description?: string;
  /** Shows the click/success/error/notify preview buttons. @default true */
  showPreview?: boolean;
  previewDescription?: string;
}

/* ---------- EntgraShortcutReference ---------- */

export interface EntgraShortcutReferenceItem {
  /** One chip per entry, e.g. `['⌘K']` or `['G', 'then', 'B']`. */
  keys: string[];
  description: string;
}

export interface EntgraShortcutReferenceProps extends EntgraPassthroughProps {
  title?: string;
  shortcuts: EntgraShortcutReferenceItem[];
}
