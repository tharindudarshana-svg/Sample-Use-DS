import React, { useEffect, useState } from 'react';
import { Modal } from '@mantine/core';
import { IconSun, IconMoon, IconChevronDown, IconClock, IconMessageCircle2, IconX } from '@tabler/icons-react';
import { cx } from '../../utils/cx';
import styles from './styles.module.css';
import type {
  EntgraThemeLocaleSwitcherProps,
  EntgraSessionTimeoutModalProps,
  EntgraKeyboardShortcutsSheetProps,
  EntgraHelpWidgetProps,
} from './types';

const DEFAULT_LOCALES = [
  { value: 'en', label: 'English' },
  { value: 'si', label: 'සිංහල' },
  { value: 'ta', label: 'தமிழ்' },
];

/** Theme (light/dark) + locale dropdown pair — the system-level appearance controls. */
export function EntgraThemeLocaleSwitcher({
  theme,
  defaultTheme = 'light',
  onThemeChange,
  locale,
  defaultLocale,
  locales = DEFAULT_LOCALES,
  onLocaleChange,
  title = 'Theme & locale',
  appearanceLabel = 'Appearance',
  languageLabel = 'Language',
  className,
  style,
}: EntgraThemeLocaleSwitcherProps) {
  const isThemeControlled = theme !== undefined;
  const [internalTheme, setInternalTheme] = useState(defaultTheme);
  const activeTheme = isThemeControlled ? theme! : internalTheme;

  const isLocaleControlled = locale !== undefined;
  const [internalLocale, setInternalLocale] = useState(defaultLocale ?? locales[0]?.value);
  const activeLocale = isLocaleControlled ? locale! : internalLocale;

  const setTheme = (mode: 'light' | 'dark') => {
    if (!isThemeControlled) setInternalTheme(mode);
    onThemeChange?.(mode);
  };

  return (
    <div className={cx(styles.card, className)} style={style}>
      <div className={styles.cardTitle}>{title}</div>
      <div className={styles.row}>
        <span className={styles.rowLabel}>{appearanceLabel}</span>
        <span className={styles.segmented}>
          <button
            type="button"
            className={cx(styles.segment, activeTheme === 'light' && styles.segmentActive)}
            onClick={() => setTheme('light')}
          >
            <IconSun size={14} />
            Light
          </button>
          <button
            type="button"
            className={cx(styles.segment, activeTheme === 'dark' && styles.segmentActive)}
            onClick={() => setTheme('dark')}
          >
            <IconMoon size={14} />
            Dark
          </button>
        </span>
      </div>
      <div className={styles.row}>
        <span className={styles.rowLabel}>{languageLabel}</span>
        <span className={styles.selectWrap}>
          <select
            className={styles.select}
            value={activeLocale}
            onChange={(e) => {
              if (!isLocaleControlled) setInternalLocale(e.target.value);
              onLocaleChange?.(e.target.value);
            }}
          >
            {locales.map((l) => (
              <option key={l.value} value={l.value}>
                {l.label}
              </option>
            ))}
          </select>
          <IconChevronDown size={13} className={styles.selectChevron} />
        </span>
      </div>
    </div>
  );
}

function formatMMSS(totalSeconds: number): string {
  const s = Math.max(0, totalSeconds);
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${m}:${String(rem).padStart(2, '0')}`;
}

/** Countdown warning modal — "Your session expires in X" with Stay signed in / Log out. */
export function EntgraSessionTimeoutModal({
  opened,
  initialSeconds = 120,
  onExpire,
  onStaySignedIn,
  onLogout,
  title = 'Session expiring',
  message = (mmss) => `You'll be signed out in ${mmss} for inactivity.`,
  staySignedInLabel = 'Stay signed in',
  logoutLabel = 'Log out',
  className,
  style,
}: EntgraSessionTimeoutModalProps) {
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds);

  useEffect(() => {
    if (!opened) return;
    setSecondsLeft(initialSeconds);
  }, [opened, initialSeconds]);

  useEffect(() => {
    if (!opened) return;
    if (secondsLeft <= 0) {
      onExpire?.();
      return;
    }
    const id = window.setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => window.clearTimeout(id);
  }, [opened, secondsLeft, onExpire]);

  return (
    <Modal opened={opened} onClose={() => onStaySignedIn?.()} withCloseButton={false} centered size="sm" radius="lg" className={className} style={style}>
      <div className={styles.timeoutBox}>
        <IconClock size={18} className={styles.timeoutIcon} />
        <div className={styles.timeoutBody}>
          <div className={styles.timeoutTitle}>{title}</div>
          <div className={styles.timeoutMessage}>{message(formatMMSS(secondsLeft))}</div>
          <div className={styles.timeoutActions}>
            <button type="button" className={styles.timeoutStay} onClick={onStaySignedIn}>
              {staySignedInLabel}
            </button>
            <button type="button" className={styles.timeoutLogout} onClick={onLogout}>
              {logoutLabel}
            </button>
          </div>
        </div>
      </div>
    </Modal>
  );
}

/** Reference list of shortcuts, grouped, shown in a modal. */
export function EntgraKeyboardShortcutsSheet({
  opened,
  onClose,
  groups,
  title = 'Keyboard shortcuts',
  className,
  style,
}: EntgraKeyboardShortcutsSheetProps) {
  return (
    <Modal opened={opened} onClose={onClose} title={title} centered size="sm" radius="lg" className={className} style={style}>
      {groups.map((group) => (
        <div className={styles.sheetGroup} key={group.title}>
          <div className={styles.sheetGroupTitle}>{group.title}</div>
          {group.shortcuts.map((s, i) => (
            <div className={styles.sheetRow} key={i}>
              <span className={styles.sheetDescription}>{s.description}</span>
              <span className={styles.keyChips}>
                {s.keys.map((k, ki) => (
                  <kbd className={styles.kbd} key={ki}>
                    {k}
                  </kbd>
                ))}
              </span>
            </div>
          ))}
        </div>
      ))}
    </Modal>
  );
}

/** Floating help launcher (bottom-right) that opens a small panel with your own content. */
export function EntgraHelpWidget({
  opened,
  defaultOpened = false,
  onOpenChange,
  label = 'Help',
  panelTitle = 'Help',
  children,
  className,
  style,
}: EntgraHelpWidgetProps) {
  const isControlled = opened !== undefined;
  const [internalOpened, setInternalOpened] = useState(defaultOpened);
  const isOpen = isControlled ? opened! : internalOpened;

  const setOpen = (next: boolean) => {
    if (!isControlled) setInternalOpened(next);
    onOpenChange?.(next);
  };

  return (
    <>
      {isOpen && (
        <div className={cx(styles.helpPanel, className)} style={style}>
          <div className={styles.helpPanelHeader}>
            <span className={styles.helpPanelTitle}>{panelTitle}</span>
            <button type="button" className={styles.helpPanelClose} aria-label="Close" onClick={() => setOpen(false)}>
              <IconX size={15} />
            </button>
          </div>
          <div className={styles.helpPanelBody}>{children}</div>
        </div>
      )}
      <button type="button" className={styles.launcher} onClick={() => setOpen(!isOpen)}>
        <span className={styles.launcherIcon}>
          <IconMessageCircle2 size={15} />
        </span>
        <span className={styles.launcherLabel}>{label}</span>
      </button>
    </>
  );
}

export default EntgraThemeLocaleSwitcher;
