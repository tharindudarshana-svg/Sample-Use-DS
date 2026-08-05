import type { ReactNode } from 'react';
import type { EntgraOption, EntgraPassthroughProps } from '../../utils/sharedTypes';
import type { EntgraFilterCondition, EntgraFilterMatch } from '../EntgraAdvancedFilterBuilder/types';

export type { EntgraFilterCondition, EntgraFilterMatch };

export interface EntgraSortOption {
  value: string;
  label: string;
}

export interface EntgraSavedView {
  id: string;
  name: string;
  meta?: string;
}

export interface EntgraSavedChip {
  id: string;
  label: string;
}

export interface EntgraTableFilterBarProps extends EntgraPassthroughProps {
  title: ReactNode;
  /** Overrides the auto-computed "N active" badge (derived from `conditions`/`defaultConditions` length otherwise). */
  activeCount?: number;

  searchValue?: string;
  onSearchChange?: (value: string) => void;
  onSearchSubmit?: (value: string) => void;
  searchPlaceholder?: string;

  sortOptions: EntgraSortOption[];
  sortValue?: string;
  onSortChange?: (value: string) => void;

  fieldOptions: EntgraOption[];
  operatorOptions: EntgraOption[];
  conditions?: EntgraFilterCondition[];
  defaultConditions?: EntgraFilterCondition[];
  onConditionsChange?: (conditions: EntgraFilterCondition[]) => void;
  match?: EntgraFilterMatch;
  defaultMatch?: EntgraFilterMatch;
  onMatchChange?: (match: EntgraFilterMatch) => void;
  onApplyFilters?: (payload: { match: EntgraFilterMatch; conditions: EntgraFilterCondition[] }) => void;
  onClearFilters?: () => void;

  savedViews?: EntgraSavedView[];
  onApplyView?: (id: string) => void;
  onDeleteView?: (id: string) => void;
  onSaveView?: (name: string) => void;

  savedChips?: EntgraSavedChip[];
  onRemoveSavedChip?: (id: string) => void;

  /** Available columns for the export panel's column picker. */
  exportColumns?: string[];
  rowCount?: number;
  onExport?: (payload: { format: 'csv' | 'pdf'; columns: string[] }) => void;

  /** The table/chart this bar mounts on top of. */
  children?: ReactNode;
}
