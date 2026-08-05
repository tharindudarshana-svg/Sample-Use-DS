import type { ReactNode } from 'react';
import type { EntgraIconType, EntgraPassthroughProps } from '../../utils/sharedTypes';

export type EntgraConfirmDialogTone = 'info' | 'warning' | 'danger';

export interface EntgraConfirmDialogProps extends EntgraPassthroughProps {
  opened: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: ReactNode;
  description?: ReactNode;
  /** Sets the icon color and the confirm button's intent. @default 'danger' */
  tone?: EntgraConfirmDialogTone;
  /** Overrides the tone's default icon. */
  icon?: EntgraIconType;
  /** @default 'Confirm' */
  confirmLabel?: ReactNode;
  /** @default 'Cancel' */
  cancelLabel?: ReactNode;
  /** Spinner + disabled state on the confirm button while an async action runs. */
  loading?: boolean;
}
