import type { ReactNode } from 'react';
import type { EntgraPassthroughProps } from '../../utils/sharedTypes';

/* ---------- ThemeLocaleSwitcher ---------- */

export type EntgraThemeMode = 'light' | 'dark';

export interface EntgraLocaleOption {
  value: string;
  label: string;
}

export interface EntgraThemeLocaleSwitcherProps extends EntgraPassthroughProps {
  theme?: EntgraThemeMode;
  defaultTheme?: EntgraThemeMode;
  onThemeChange?: (mode: EntgraThemeMode) => void;
  locale?: string;
  defaultLocale?: string;
  /** @default [{value:'en',label:'English'},{value:'si',label:'සිංහල'},{value:'ta',label:'தமிழ்'}] */
  locales?: EntgraLocaleOption[];
  onLocaleChange?: (value: string) => void;
  title?: string;
  appearanceLabel?: string;
  languageLabel?: string;
}

/* ---------- SessionTimeoutModal ---------- */

export interface EntgraSessionTimeoutModalProps extends EntgraPassthroughProps {
  opened: boolean;
  /** Seconds the countdown starts from when `opened` becomes true. @default 120 */
  initialSeconds?: number;
  /** Fires once the countdown reaches 0 while still open. */
  onExpire?: () => void;
  onStaySignedIn?: () => void;
  onLogout?: () => void;
  title?: string;
  /** `(mmss) => string`, receives the formatted "M:SS" countdown. */
  message?: (mmss: string) => string;
  staySignedInLabel?: string;
  logoutLabel?: string;
}

/* ---------- KeyboardShortcutsSheet ---------- */

export interface EntgraShortcutSheetItem {
  keys: string[];
  description: string;
}

export interface EntgraShortcutSheetGroup {
  title: string;
  shortcuts: EntgraShortcutSheetItem[];
}

export interface EntgraKeyboardShortcutsSheetProps extends EntgraPassthroughProps {
  opened: boolean;
  onClose: () => void;
  groups: EntgraShortcutSheetGroup[];
  title?: string;
}

/* ---------- HelpWidget ---------- */

export interface EntgraHelpWidgetProps extends EntgraPassthroughProps {
  opened?: boolean;
  defaultOpened?: boolean;
  onOpenChange?: (opened: boolean) => void;
  label?: string;
  panelTitle?: string;
  children?: ReactNode;
}
