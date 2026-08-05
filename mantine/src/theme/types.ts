import type { ReactNode } from 'react';

export interface EntgraThemeProviderProps {
  children: ReactNode;
  /** Brand accent color (any valid CSS color). Re-themes every Entgra* component. @default '#2b303b' */
  accent?: string;
  /** Base corner radius in px, used by controls/cards/pills across the library. @default 12 */
  radius?: number;
  /** Forwarded to Mantine's `colorScheme` handling. @default 'light' */
  colorScheme?: 'light' | 'dark';
  /** Inject the Poppins + JetBrains Mono `<link>` tags into `<head>` on mount. Set false if your app already loads these fonts. @default true */
  injectGoogleFonts?: boolean;
  /** Extra class name applied to the root wrapper. */
  className?: string;
}
