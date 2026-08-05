import type { ReactNode } from 'react';
import type { EntgraIconType, EntgraPassthroughProps } from '../../utils/sharedTypes';

export type EntgraAlertTone = 'success' | 'warning' | 'danger' | 'info';

export interface EntgraAlertProps extends EntgraPassthroughProps {
  /** @default 'info' */
  tone?: EntgraAlertTone;
  title?: ReactNode;
  /** Description body under the title. */
  children?: ReactNode;
  /** Overrides the tone's default icon. */
  icon?: EntgraIconType;
  /** Shows a close button; the alert hides itself once dismissed. @default false */
  dismissible?: boolean;
  onDismiss?: () => void;
}
