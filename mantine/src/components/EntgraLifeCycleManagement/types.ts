import type { ReactNode } from 'react';
import type { EntgraPassthroughProps } from '../../utils/sharedTypes';

export interface EntgraLifecycleState {
  key: string;
  label: ReactNode;
  desc?: ReactNode;
}

export interface EntgraLifecycleHistoryEntry {
  label: ReactNode;
  when: ReactNode;
  by: ReactNode;
}

export interface EntgraLifeCycleManagementProps extends EntgraPassthroughProps {
  opened: boolean;
  onClose: () => void;
  /** The states a record can move to; rendered as selectable cards. */
  states: EntgraLifecycleState[];
  /** Controlled selected next state. */
  value?: string;
  /** Uncontrolled initial selected next state. */
  defaultValue?: string;
  onChange?: (key: string) => void;
  /** Fires with the selected state key when "Confirm change" is clicked. */
  onConfirm: (key: string) => void;
  /** @default 'Change status' */
  title?: ReactNode;
  /** Record identity + current state (e.g. "Account 0507670108 — currently Active"). */
  subtitle?: ReactNode;
  /** Full history of past transitions, most recent first. */
  history?: EntgraLifecycleHistoryEntry[];
  /** @default 'History' */
  historyLabel?: ReactNode;
  /** @default 'Cancel' */
  cancelLabel?: ReactNode;
  /** @default 'Confirm change' */
  confirmLabel?: ReactNode;
  confirmLoading?: boolean;
}
