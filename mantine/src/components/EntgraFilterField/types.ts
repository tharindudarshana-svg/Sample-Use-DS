import type { ReactNode } from 'react';
import type { EntgraOption, EntgraPassthroughProps } from '../../utils/sharedTypes';

export type EntgraFilterFieldType = 'search' | 'select' | 'multiselect' | 'daterange' | 'numberrange' | 'togglegroup';

export interface EntgraFilterFieldProps extends EntgraPassthroughProps {
  type: EntgraFilterFieldType;
  /** Card title, shown above the control. Omit together with `bare` to embed just the control in a toolbar. */
  title?: ReactNode;
  description?: ReactNode;
  /** Render just the control, without the title/description card wrapper — for embedding in a toolbar. @default false */
  bare?: boolean;
  placeholder?: string;

  /** search */
  value?: string;
  onChange?: (value: string) => void;

  /** select */
  options?: EntgraOption[];

  /** multiselect */
  selected?: string[];
  onSelectedChange?: (values: string[]) => void;

  /** daterange */
  presets?: EntgraOption[];
  activePreset?: string;
  onPresetChange?: (value: string) => void;
  startDate?: string;
  endDate?: string;
  onStartDateChange?: (value: string) => void;
  onEndDateChange?: (value: string) => void;

  /** numberrange */
  min?: string;
  max?: string;
  onMinChange?: (value: string) => void;
  onMaxChange?: (value: string) => void;

  /** togglegroup */
  segments?: EntgraOption[];
  activeSegment?: string;
  onSegmentChange?: (value: string) => void;
}
