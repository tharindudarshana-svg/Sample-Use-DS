import type { ReactNode } from 'react';
import type { EntgraIconType, EntgraPassthroughProps } from '../../utils/sharedTypes';
import type { EntgraButtonSize } from '../EntgraButton/types';

export interface EntgraSplitButtonAction {
  key?: string;
  label: ReactNode;
  icon?: EntgraIconType;
  onClick?: () => void;
  disabled?: boolean;
}

export interface EntgraSplitButtonProps extends EntgraPassthroughProps {
  /** Label for the default (primary) action. */
  label: ReactNode;
  /** Fires when the main part of the button is clicked. */
  onClick?: () => void;
  /** Alternative actions listed in the caret's menu. */
  actions: EntgraSplitButtonAction[];
  /** @default 'md' */
  size?: EntgraButtonSize;
  disabled?: boolean;
  loading?: boolean;
}

export interface EntgraButtonGroupOption {
  value: string;
  label: ReactNode;
  icon?: EntgraIconType;
  disabled?: boolean;
}

export interface EntgraButtonGroupProps extends EntgraPassthroughProps {
  options: EntgraButtonGroupOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** @default 'md' */
  size?: EntgraButtonSize;
}

export type EntgraFabPosition = 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left' | 'static';

export interface EntgraFabProps extends EntgraPassthroughProps {
  icon: EntgraIconType;
  /** Optional label that expands next to the icon on hover/focus. */
  label?: ReactNode;
  onClick?: () => void;
  /** Falls back to `label` (if a string) when omitted. */
  'aria-label'?: string;
  disabled?: boolean;
  /** `static` renders inline instead of fixed to the viewport — use inside a demo/preview surface. @default 'bottom-right' */
  position?: EntgraFabPosition;
}
