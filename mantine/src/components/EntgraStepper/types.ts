import type { ReactNode } from 'react';
import type { EntgraPassthroughProps } from '../../utils/sharedTypes';

export interface EntgraStepperStep {
  /** Short label shown under the step dot. */
  label: string;
  /** Content-panel heading. Defaults to `label`. */
  title?: ReactNode;
  /** Content-panel body. */
  description?: ReactNode;
}

export interface EntgraStepperProps extends EntgraPassthroughProps {
  steps: EntgraStepperStep[];

  activeStep?: number;
  defaultActiveStep?: number;
  onStepChange?: (index: number) => void;

  onNext?: () => void;
  onBack?: () => void;

  /** Clicking a completed step's dot jumps to it. @default true */
  allowJumpToCompleted?: boolean;

  /** @default 'Back' */
  backLabel?: string;
  /** Label for Next on every step but the last. @default 'Continue' */
  nextLabel?: string;
  /** Label for Next on the last step. @default 'Finish' */
  finishLabel?: string;
  /** Hides the Next button on the last step. @default false */
  hideNextOnLastStep?: boolean;
}
