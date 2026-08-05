import type { EntgraOption, EntgraPassthroughProps } from '../../utils/sharedTypes';

export type EntgraFilterMatch = 'all' | 'any';

export interface EntgraFilterCondition {
  id: string;
  field: string;
  operator: string;
  value: string;
}

export interface EntgraAdvancedFilterBuilderProps extends EntgraPassthroughProps {
  fieldOptions: EntgraOption[];
  operatorOptions: EntgraOption[];

  conditions?: EntgraFilterCondition[];
  defaultConditions?: EntgraFilterCondition[];
  onConditionsChange?: (conditions: EntgraFilterCondition[]) => void;

  match?: EntgraFilterMatch;
  defaultMatch?: EntgraFilterMatch;
  onMatchChange?: (match: EntgraFilterMatch) => void;

  onApply?: (payload: { match: EntgraFilterMatch; conditions: EntgraFilterCondition[] }) => void;
  onClear?: () => void;

  /** Shows a "Save filter" button next to Clear all/Apply (used when mounted inside EntgraTableFilterBar). @default false */
  showSaveFilter?: boolean;
  onSaveFilter?: () => void;

  /** Header copy: `'panel'` = "Show records where ALL/ANY of the conditions match" (table toolbar panel); `'standalone'` = "Show records where all/any of the following are true:" (standalone card). @default 'standalone' */
  headerVariant?: 'standalone' | 'panel';
}
