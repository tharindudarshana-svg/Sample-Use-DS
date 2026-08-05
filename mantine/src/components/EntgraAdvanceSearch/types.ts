import type { ReactNode } from 'react';
import type { EntgraIconType, EntgraOption, EntgraPassthroughProps } from '../../utils/sharedTypes';

export interface EntgraAdvanceSearchResult {
  id: string;
  icon?: EntgraIconType;
  title: ReactNode;
  meta?: ReactNode;
  /** Short type badge, e.g. "Account", "Invoice". */
  type: string;
  onOpen?: () => void;
}

export interface EntgraAdvanceSearchRecent {
  label: string;
  onClick?: () => void;
}

export interface EntgraAdvanceSearchProps extends EntgraPassthroughProps {
  query?: string;
  onQueryChange?: (value: string) => void;
  placeholder?: string;
  /** Fires on Enter — open the first result. */
  onEnter?: () => void;

  scopes: EntgraOption[];
  activeScope?: string;
  onScopeChange?: (value: string) => void;

  results: EntgraAdvanceSearchResult[];
  resultsLabel?: ReactNode;

  recentSearches?: EntgraAdvanceSearchRecent[];

  /** Shows the field/operator/value advanced row. Controlled if passed with `onAdvancedToggle`, otherwise self-managed. */
  advancedOpen?: boolean;
  onAdvancedToggle?: (open: boolean) => void;
  advancedFieldOptions?: EntgraOption[];
  advancedOperatorOptions?: EntgraOption[];
  onAdvancedApply?: (payload: { field: string; operator: string; value: string }) => void;
}
