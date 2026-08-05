import type { ReactNode } from 'react';
import type { EntgraButtonVariant } from '../EntgraButton/types';
import type { EntgraPassthroughProps } from '../../utils/sharedTypes';

export interface EntgraModalAction {
  label: ReactNode;
  onClick?: () => void;
  /** @default 'primary' for the primary action, 'secondary' for the secondary action */
  variant?: EntgraButtonVariant;
  loading?: boolean;
  disabled?: boolean;
}

export interface EntgraModalProps extends EntgraPassthroughProps {
  opened: boolean;
  onClose: () => void;
  title?: ReactNode;
  /** Small muted line under the title. */
  subtitle?: ReactNode;
  children?: ReactNode;
  /** Right-hand primary action in the footer. */
  primaryAction?: EntgraModalAction;
  /** Left-hand secondary action in the footer. @default a "Cancel" button calling `onClose` */
  secondaryAction?: EntgraModalAction | null;
  /** Fully custom footer — overrides `primaryAction`/`secondaryAction` when set. */
  footer?: ReactNode;
  /** Modal content max-width in px. @default 460 */
  size?: number;
  closeOnClickOutside?: boolean;
  closeOnEscape?: boolean;
}
