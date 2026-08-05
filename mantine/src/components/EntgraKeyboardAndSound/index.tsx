import React, { useEffect, useState } from 'react';
import { IconVolume, IconCheck, IconX, IconBell } from '@tabler/icons-react';
import { EntgraSwitch } from '../EntgraSelectionControls';
import { playEntgraSound, setEntgraSoundEnabled, isEntgraSoundEnabled } from '../../utils/sound';
import { cx } from '../../utils/cx';
import styles from './styles.module.css';
import type {
  EntgraKeyboardBindings,
  EntgraKeyboardShortcutsOptions,
  EntgraSoundToggleProps,
  EntgraShortcutReferenceProps,
} from './types';

const TEXT_ENTRY_TAGS = new Set(['INPUT', 'TEXTAREA', 'SELECT']);

function isMac(): boolean {
  return typeof navigator !== 'undefined' && /Mac|iPod|iPhone|iPad/.test(navigator.platform);
}

function isTextEntryTarget(target: EventTarget | null): boolean {
  const el = target as HTMLElement | null;
  if (!el) return false;
  if (TEXT_ENTRY_TAGS.has(el.tagName)) return true;
  return el.isContentEditable;
}

function matches(binding: string, e: KeyboardEvent): boolean {
  const parts = binding.toLowerCase().split('+');
  const wantsMod = parts.includes('mod');
  const wantsShift = parts.includes('shift');
  const wantsAlt = parts.includes('alt');
  const mainKey = parts[parts.length - 1];

  const modPressed = isMac() ? e.metaKey : e.ctrlKey;
  if (wantsMod !== modPressed) return false;
  if (wantsShift !== e.shiftKey) return false;
  if (wantsAlt !== e.altKey) return false;

  const key = e.key.toLowerCase();
  if (mainKey === 'escape' || mainKey === 'esc') return key === 'escape';
  if (mainKey === 'enter' || mainKey === 'return') return key === 'enter';
  if (mainKey === 'space') return key === ' ' || key === 'spacebar';
  return key === mainKey;
}

/**
 * Wires a global `keydown` listener for a map of shortcuts, e.g.
 * `{ 'mod+k': openPalette, 'escape': closeAny, '/': focusSearch }`.
 * `'mod'` means Cmd on Mac and Ctrl elsewhere. Bindings that don't include
 * `'mod'` and aren't `'escape'` are ignored while focus is in a text field,
 * so `/` doesn't hijack normal typing. Cleans up on unmount.
 */
export function useEntgraKeyboardShortcuts(
  bindings: EntgraKeyboardBindings,
  options?: EntgraKeyboardShortcutsOptions,
) {
  useEffect(() => {
    if (options?.enabled === false) return;
    if (typeof window === 'undefined') return;

    function handleKeyDown(e: KeyboardEvent) {
      for (const combo of Object.keys(bindings)) {
        if (!matches(combo, e)) continue;
        const isModCombo = combo.toLowerCase().includes('mod');
        const isEscape = combo.toLowerCase() === 'escape' || combo.toLowerCase() === 'esc';
        if (!isModCombo && !isEscape && isTextEntryTarget(e.target)) continue;
        bindings[combo](e);
        return;
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [bindings, options?.enabled]);
}

/** On/off switch for UI sound cues, wired to `setEntgraSoundEnabled`, plus preview buttons for each cue. */
export function EntgraSoundToggle({
  label = 'UI sounds',
  description = 'Short, low-volume cues confirm an action landed. Click to preview.',
  showPreview = true,
  previewDescription,
  className,
  style,
}: EntgraSoundToggleProps) {
  const [enabled, setEnabled] = useState(() => isEntgraSoundEnabled());

  const handleToggle = (next: boolean) => {
    setEntgraSoundEnabled(next);
    setEnabled(next);
  };

  return (
    <div className={cx(styles.card, className)} style={style}>
      <div className={styles.header}>
        <span className={styles.title}>{label}</span>
        <EntgraSwitch className={styles.switchRow} checked={enabled} onChange={handleToggle} />
      </div>
      <p className={styles.description}>{previewDescription ?? description}</p>
      {showPreview && (
        <div className={styles.previewGrid}>
          <button type="button" className={styles.previewBtn} onClick={() => playEntgraSound('click')}>
            <IconVolume size={15} />
            Click
          </button>
          <button
            type="button"
            className={cx(styles.previewBtn, styles.previewSuccess)}
            onClick={() => playEntgraSound('success')}
          >
            <IconCheck size={15} />
            Success
          </button>
          <button
            type="button"
            className={cx(styles.previewBtn, styles.previewError)}
            onClick={() => playEntgraSound('error')}
          >
            <IconX size={15} />
            Error
          </button>
          <button type="button" className={styles.previewBtn} onClick={() => playEntgraSound('notify')}>
            <IconBell size={15} />
            Notify
          </button>
        </div>
      )}
    </div>
  );
}

/** Presentational reference list of shortcut chips — grouped rows of key combo + description. */
export function EntgraShortcutReference({ title, shortcuts, className, style }: EntgraShortcutReferenceProps) {
  return (
    <div className={cx(styles.card, className)} style={style}>
      {title && <div className={styles.refTitle}>{title}</div>}
      {shortcuts.map((s, i) => (
        <div className={styles.refRow} key={i}>
          <span className={styles.refDescription}>{s.description}</span>
          <span className={styles.refChips}>
            {s.keys.map((k, ki) => (
              <kbd className={styles.kbd} key={ki}>
                {k}
              </kbd>
            ))}
          </span>
        </div>
      ))}
    </div>
  );
}

export default EntgraSoundToggle;
