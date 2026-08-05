import type { EntgraPassthroughProps } from '../../utils/sharedTypes';

export type EntgraDatamodeValue = 'live' | 'daily' | 'monthly' | 'yearly' | 'range';

export interface EntgraDatamode {
  value: EntgraDatamodeValue;
  label: string;
}

export interface EntgraDatamodeSelectorProps extends EntgraPassthroughProps {
  value?: EntgraDatamodeValue;
  defaultValue?: EntgraDatamodeValue;
  onChange?: (value: EntgraDatamodeValue) => void;
  /** @default Live/Daily/Monthly/Yearly/Range */
  modes?: EntgraDatamode[];
  /** Caption shown on the right of the toolbar; overrides the per-mode default caption. */
  caption?: string;
  /** Default captions per mode, shown when `caption` is not passed. */
  captions?: Partial<Record<EntgraDatamodeValue, string>>;
  /** Range mode only. */
  startDate?: string;
  endDate?: string;
  onStartDateChange?: (value: string) => void;
  onEndDateChange?: (value: string) => void;
}
