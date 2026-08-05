import type { ReactNode } from 'react';
import type { EntgraPassthroughProps } from '../../utils/sharedTypes';

export interface EntgraStickyActionBarProps extends EntgraPassthroughProps {
  /** Whether the form has unsaved changes. Save is disabled when this is `false`. @default false */
  dirty?: boolean;
  onSave?: () => void;
  onDiscard?: () => void;
  /** @default 'Save changes' */
  saveLabel?: ReactNode;
  /** @default 'Discard' */
  discardLabel?: ReactNode;
  /** @default 'Unsaved changes' */
  unsavedLabel?: ReactNode;
  /** Save is in flight — shows a spinner and disables both buttons. @default false */
  loading?: boolean;
  /** Force-disables Save regardless of `dirty` (e.g. a validation error). @default false */
  saveDisabled?: boolean;
  /** Sticks the bar to the bottom of its scroll container. @default true */
  sticky?: boolean;
}
