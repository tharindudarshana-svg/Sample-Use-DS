import type { ReactNode } from 'react';
import type { EntgraPassthroughProps } from '../../utils/sharedTypes';

export interface EntgraFilterSummaryChip {
  id: string;
  label: ReactNode;
}

export interface EntgraFilterSummaryBarProps extends EntgraPassthroughProps {
  chips: EntgraFilterSummaryChip[];
  onRemove: (id: string) => void;
  /** Shown when `chips` is empty. @default 'None applied.' */
  emptyLabel?: ReactNode;
  /** Number of records matching the current filters — shown at the right as "Matched N of total". */
  matched?: number;
  total?: number;
}
