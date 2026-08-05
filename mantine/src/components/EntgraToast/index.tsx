import React, { createContext, useCallback, useContext, useRef, useState } from 'react';
import { IconX } from '@tabler/icons-react';
import { playEntgraSound } from '../../utils/sound';
import { cx } from '../../utils/cx';
import styles from './styles.module.css';
import type { EntgraToastContextValue, EntgraToastProps, EntgraToastProviderProps, EntgraToastRecord, EntgraToastTone } from './types';

const EntgraToastContext = createContext<EntgraToastContextValue | null>(null);

const SOUND_FOR_TONE: Record<EntgraToastTone, 'success' | 'error' | 'notify'> = {
  success: 'success',
  error: 'error',
  info: 'notify',
  warning: 'notify',
};

/** A single toast pill. Exported for standalone previews — normally you render toasts via `EntgraToastProvider`. */
export function EntgraToast({ tone, message, onClose }: EntgraToastProps) {
  return (
    <div className={styles.toast}>
      <span className={cx(styles.dot, styles[tone])} />
      <span className={styles.message}>{message}</span>
      {onClose && (
        <button type="button" aria-label="dismiss" className={styles.close} onClick={onClose}>
          <IconX size={14} />
        </button>
      )}
    </div>
  );
}

/**
 * Mounts the toast stack (bottom-right, auto-dismissing) and provides
 * `useEntgraToast()` to any descendant. Mount once near the root of your
 * app, inside `EntgraThemeProvider`.
 */
export function EntgraToastProvider({ children, duration = 3400, maxToasts = 4 }: EntgraToastProviderProps) {
  const [toasts, setToasts] = useState<EntgraToastRecord[]>([]);
  const idRef = useRef(0);
  const timers = useRef<Map<string, ReturnType<typeof setTimeout>>>(new Map());

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
    const timer = timers.current.get(id);
    if (timer) {
      clearTimeout(timer);
      timers.current.delete(id);
    }
  }, []);

  const addToast = useCallback(
    (tone: EntgraToastTone, message: React.ReactNode) => {
      const id = `entgra-toast-${++idRef.current}`;
      try {
        playEntgraSound(SOUND_FOR_TONE[tone]);
      } catch {
        // no-op — sound is best-effort
      }
      setToasts((prev) => {
        const next = [...prev, { id, tone, message }];
        return next.length > maxToasts ? next.slice(next.length - maxToasts) : next;
      });
      const timer = setTimeout(() => removeToast(id), duration);
      timers.current.set(id, timer);
    },
    [duration, maxToasts, removeToast],
  );

  return (
    <EntgraToastContext.Provider value={{ addToast }}>
      {children}
      <div className={styles.stack}>
        {toasts.map((t) => (
          <EntgraToast key={t.id} tone={t.tone} message={t.message} onClose={() => removeToast(t.id)} />
        ))}
      </div>
    </EntgraToastContext.Provider>
  );
}

/** Returns `{ addToast }` — call `addToast(tone, message)` from anywhere under `EntgraToastProvider`. */
export function useEntgraToast(): EntgraToastContextValue {
  const ctx = useContext(EntgraToastContext);
  if (!ctx) {
    throw new Error('useEntgraToast() must be called within an EntgraToastProvider.');
  }
  return ctx;
}

export default EntgraToastProvider;
