import type { EntgraPassthroughProps } from '../../utils/sharedTypes';

export type EntgraOnboardingPlacement = 'top' | 'bottom' | 'left' | 'right';

export interface EntgraOnboardingStep {
  title: string;
  description: string;
  /** CSS selector resolved with `document.querySelector` at render time. Ignored if `anchorEl` is set. */
  anchorSelector?: string;
  /** Direct element ref, takes priority over `anchorSelector`. */
  anchorEl?: HTMLElement | null;
  /** Which side of the anchor the bubble opens toward. @default 'bottom' */
  placement?: EntgraOnboardingPlacement;
}

export interface EntgraOnboardingTourProps extends EntgraPassthroughProps {
  steps: EntgraOnboardingStep[];
  /** Whether the tour is showing. @default true */
  open?: boolean;
  /** Controlled current step index. */
  step?: number;
  defaultStep?: number;
  onStepChange?: (index: number) => void;
  /** Fires on Skip, or Next from the final step. */
  onClose?: () => void;
  skipLabel?: string;
  nextLabel?: string;
  /** Button label on the final step. @default 'Done' */
  doneLabel?: string;
  /** e.g. `(i, total) => \`Step ${i} of ${total}\`` */
  stepLabel?: (current: number, total: number) => string;
  /** Draws a ring highlight around the anchored element. @default true */
  highlightAnchor?: boolean;
}
