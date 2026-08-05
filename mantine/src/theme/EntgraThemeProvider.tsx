import React, { useEffect, useMemo } from 'react';
import { MantineProvider, createTheme } from '@mantine/core';
import { defaultAccent, defaultRadius, fontFamily } from './tokens';
import type { EntgraThemeProviderProps } from './types';
import './tokens.css';

const FONT_LINK_ID = 'entgra-ui-fonts';

function useGoogleFonts(enabled: boolean) {
  useEffect(() => {
    if (!enabled || typeof document === 'undefined') return;
    if (document.getElementById(FONT_LINK_ID)) return;
    const link = document.createElement('link');
    link.id = FONT_LINK_ID;
    link.rel = 'stylesheet';
    link.href =
      'https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap';
    document.head.appendChild(link);
  }, [enabled]);
}

/**
 * Root provider for the Ash design system. Wraps Mantine's `MantineProvider`
 * and exposes the whole library's re-theming surface as two props: `accent`
 * and `radius`. Every Entgra* component reads these back out via the
 * `--entgra-accent` / `--entgra-radius` CSS custom properties set here, so a
 * single change on this provider restyles the entire tree beneath it.
 *
 * Mount it once near the root of your app:
 *
 * ```tsx
 * <EntgraThemeProvider accent="#5b3df0" radius={10}>
 *   <App />
 * </EntgraThemeProvider>
 * ```
 */
export function EntgraThemeProvider({
  children,
  accent = defaultAccent,
  radius = defaultRadius,
  colorScheme = 'light',
  injectGoogleFonts = true,
  className,
}: EntgraThemeProviderProps) {
  useGoogleFonts(injectGoogleFonts);

  const mantineTheme = useMemo(
    () =>
      createTheme({
        fontFamily: fontFamily.base,
        fontFamilyMonospace: fontFamily.mono,
        defaultRadius: `${radius}px`,
        primaryColor: 'dark',
        headings: { fontFamily: fontFamily.base, fontWeight: '600' },
      }),
    [radius],
  );

  const rootStyle: React.CSSProperties & Record<string, string> = {
    '--entgra-accent': accent,
    '--entgra-accent-soft': `color-mix(in srgb, ${accent} 12%, #fff)`,
    '--entgra-accent-300': `color-mix(in srgb, ${accent} 55%, #fff)`,
    '--entgra-accent-700': `color-mix(in srgb, ${accent} 80%, #000)`,
    '--entgra-radius': `${radius}px`,
  };

  return (
    <MantineProvider theme={mantineTheme} forceColorScheme={colorScheme}>
      <div className={['entgra-root', className].filter(Boolean).join(' ')} style={rootStyle}>
        {children}
      </div>
    </MantineProvider>
  );
}

export default EntgraThemeProvider;
