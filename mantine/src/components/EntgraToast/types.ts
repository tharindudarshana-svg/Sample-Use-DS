import type { ReactNode } from 'react';

export type EntgraToastTone = 'success' | 'error' | 'info' | 'warning';

export interface EntgraToastRecord {
  id: string;
  tone: EntgraToastTone;
  message: ReactNode;
}

export interface EntgraToastProps {
  tone: EntgraToastTone;
  message: ReactNode;
  onClose?: () => void;
}

export interface EntgraToastProviderProps {
  children: ReactNode;
  /** ms before a toast auto-dismisses. @default 3400 */
  duration?: number;
  /** Caps how many toasts stack at once — oldest drops first past this. @default 4 */
  maxToasts?: number;
}

export interface EntgraToastContextValue {
  /** Pushes a toast; it stacks bottom-right, plays a tone-matched sound cue, and auto-dismisses after `duration` ms. */
  addToast: (tone: EntgraToastTone, message: ReactNode) => void;
}
