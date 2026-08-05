import type { EntgraPassthroughProps } from '../../utils/sharedTypes';

export type EntgraApprovalStepStatus = 'approved' | 'current' | 'pending';

export interface EntgraApprovalStep {
  /** Name (and, if you like, role) of the person at this point in the chain, e.g. "Branch Manager". */
  approver: string;
  status: EntgraApprovalStepStatus;
  /** Right-aligned date/time, e.g. "03 Feb" or "Now". */
  timestamp?: string;
  /** Secondary line — who acted, a quoted comment, or "Not started" copy. */
  note?: string;
  /** Overrides the auto-derived heading (defaults to "{approvedLabel} — {approver}" / "{currentLabel} — {approver}" / "{approver}" by status). */
  title?: string;
  /** Number shown inside the circle for `current`/`pending` steps. Defaults to the step's 1-based position. */
  stepNumber?: number;
}

export interface EntgraApprovalTrackerProps extends EntgraPassthroughProps {
  steps: EntgraApprovalStep[];
  /** Heading prefix used for `status: 'approved'` steps when `title` isn't set. @default 'Approved' */
  approvedLabel?: string;
  /** Heading prefix used for `status: 'current'` steps when `title` isn't set. @default 'Awaiting' */
  currentLabel?: string;
}
