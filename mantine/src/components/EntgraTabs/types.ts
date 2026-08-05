import type { ReactNode } from 'react';
import type { EntgraPassthroughProps } from '../../utils/sharedTypes';

export interface EntgraTabItem {
  value: string;
  label: ReactNode;
  /** Panel content rendered under this tab. Omit for tabs that just navigate/emit `onChange`. */
  content?: ReactNode;
  disabled?: boolean;
}

export interface EntgraTabsProps extends EntgraPassthroughProps {
  /** Tab definitions, in display order. */
  items: EntgraTabItem[];
  /** Controlled active tab value. */
  value?: string;
  /** Uncontrolled initial active tab. @default items[0].value */
  defaultValue?: string;
  onChange?: (value: string) => void;
}

export interface EntgraSegmentedControlItem {
  value: string;
  label: ReactNode;
}

export interface EntgraSegmentedControlProps extends EntgraPassthroughProps {
  /** Segment definitions — plain strings are used as both value and label. */
  data: Array<EntgraSegmentedControlItem | string>;
  /** Controlled active segment value. */
  value?: string;
  /** Uncontrolled initial active segment. @default data[0]'s value */
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** Stretches segments to fill the container width. @default false */
  fullWidth?: boolean;
}
