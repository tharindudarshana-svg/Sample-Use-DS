import type { ReactNode, MouseEventHandler } from 'react';
import type { EntgraIconType, EntgraPassthroughProps } from '../../utils/sharedTypes';

export type EntgraButtonVariant = 'primary' | 'secondary' | 'ghost' | 'outline' | 'destructive' | 'link';
export type EntgraButtonSize = 'sm' | 'md' | 'lg';

export interface EntgraButtonProps extends EntgraPassthroughProps {
  children?: ReactNode;
  /** @default 'primary' */
  variant?: EntgraButtonVariant;
  /** @default 'md' */
  size?: EntgraButtonSize;
  icon?: EntgraIconType;
  /** @default 'left' */
  iconPosition?: 'left' | 'right';
  loading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  /** @default 'button' */
  type?: 'button' | 'submit' | 'reset';
  onClick?: MouseEventHandler<HTMLButtonElement>;
  'aria-label'?: string;
}

export interface EntgraIconButtonProps extends EntgraPassthroughProps {
  icon: EntgraIconType;
  /** Required — icon-only buttons must announce their purpose to screen readers. */
  'aria-label': string;
  /** @default 'md' */
  size?: EntgraButtonSize;
  /** @default 'default' */
  variant?: 'default' | 'ghost';
  disabled?: boolean;
  onClick?: MouseEventHandler<HTMLButtonElement>;
}
