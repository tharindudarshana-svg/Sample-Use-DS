import type { EntgraOption, EntgraPassthroughProps } from '../../utils/sharedTypes';

export type EntgraSortDirection = 'asc' | 'desc';

export interface EntgraOrganizeBarProps extends EntgraPassthroughProps {
  /** Pills for the saved-view switcher. @default [{value:'all',label:'All bills'},{value:'overdue',label:'Overdue only'},{value:'region',label:'My region'}] */
  savedViews?: EntgraOption[];
  activeView?: string;
  defaultActiveView?: string;
  onViewChange?: (value: string) => void;
  /** Shows the dashed "Save view" pill when passed. */
  onSaveView?: () => void;
  savedViewsLabel?: string;
  saveViewLabel?: string;

  /** @default [{value:'billDate',label:'Bill date'},{value:'amount',label:'Amount'},{value:'status',label:'Status'}] */
  sortOptions?: EntgraOption[];
  sortValue?: string;
  defaultSortValue?: string;
  onSortChange?: (value: string) => void;
  sortDirection?: EntgraSortDirection;
  defaultSortDirection?: EntgraSortDirection;
  onSortDirectionChange?: (direction: EntgraSortDirection) => void;
  sortLabel?: string;

  /** @default [{value:'none',label:'None'},{value:'tariff',label:'Tariff'},{value:'csc',label:'CSC'}] */
  groupOptions?: EntgraOption[];
  groupValue?: string;
  defaultGroupValue?: string;
  onGroupChange?: (value: string) => void;
  groupLabel?: string;
}
