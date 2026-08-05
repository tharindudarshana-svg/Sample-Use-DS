import type { ReactNode } from 'react';
import type { EntgraPassthroughProps } from '../../utils/sharedTypes';

export interface EntgraSettingsNavItem {
  id: string;
  label: string;
}

export interface EntgraSettingsRow {
  label: ReactNode;
  description?: ReactNode;
  control: ReactNode;
}

export interface EntgraSettingsSection {
  /** Optional small heading above the rows (the source has none — most consumers will leave this out). */
  title?: string;
  rows: EntgraSettingsRow[];
}

export interface EntgraSettingsPanelProps extends EntgraPassthroughProps {
  navItems: EntgraSettingsNavItem[];
  activeNavItem?: string;
  onNavChange?: (id: string) => void;
  sections: EntgraSettingsSection[];
}
