import type { ReactNode } from 'react';
import type { EntgraIconType, EntgraPassthroughProps } from '../../utils/sharedTypes';

export interface EntgraVerticalTabsItem {
  value: string;
  label: ReactNode;
  icon?: EntgraIconType;
  disabled?: boolean;
  /** Panel heading. Defaults to `label` when omitted. */
  title?: ReactNode;
  /** Panel body content. */
  content?: ReactNode;
}

export interface EntgraVerticalTabsProps extends EntgraPassthroughProps {
  items: EntgraVerticalTabsItem[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
}
