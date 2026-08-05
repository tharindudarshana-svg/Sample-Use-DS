import React, { useState } from 'react';
import { EntgraModal } from '../EntgraModal';
import { cx } from '../../utils/cx';
import styles from './styles.module.css';
import type { EntgraLifeCycleManagementProps } from './types';

/**
 * A reusable dialog for moving a record through its lifecycle — pick the
 * next state from a set of cards and see the full history underneath. Used
 * for account status, disconnection notices, or any workflow with named
 * states. Composes `EntgraModal`.
 */
export function EntgraLifeCycleManagement({
  opened,
  onClose,
  states,
  value,
  defaultValue,
  onChange,
  onConfirm,
  title = 'Change status',
  subtitle,
  history = [],
  historyLabel = 'History',
  cancelLabel = 'Cancel',
  confirmLabel = 'Confirm change',
  confirmLoading = false,
  className,
  style,
}: EntgraLifeCycleManagementProps) {
  const [internal, setInternal] = useState<string | undefined>(defaultValue ?? states[0]?.key);
  const selected = value ?? internal;

  const choose = (key: string) => {
    if (value === undefined) setInternal(key);
    onChange?.(key);
  };

  return (
    <EntgraModal
      opened={opened}
      onClose={onClose}
      title={title}
      subtitle={subtitle}
      size={480}
      className={className}
      style={style}
      secondaryAction={{ label: cancelLabel, onClick: onClose }}
      primaryAction={{
        label: confirmLabel,
        onClick: () => selected && onConfirm(selected),
        disabled: !selected,
        loading: confirmLoading,
      }}
    >
      <div className={styles.cards}>
        {states.map((s) => (
          <div
            key={s.key}
            role="button"
            tabIndex={0}
            className={cx(styles.card, s.key === selected && styles.cardSelected)}
            onClick={() => choose(s.key)}
            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && choose(s.key)}
          >
            <div className={styles.cardLabel}>{s.label}</div>
            {s.desc && <div className={styles.cardDesc}>{s.desc}</div>}
          </div>
        ))}
      </div>

      {history.length > 0 && (
        <>
          <div className={styles.historyLabel}>{historyLabel}</div>
          <div className={styles.timeline}>
            {history.map((h, i) => (
              <div key={i} className={styles.timelineRow}>
                <div className={styles.timelineRail}>
                  <span className={styles.timelineDot} />
                  {i < history.length - 1 && <span className={styles.timelineLine} />}
                </div>
                <div className={styles.timelineBody}>
                  <div className={styles.timelineTitle}>{h.label}</div>
                  <div className={styles.timelineMeta}>
                    {h.when} · {h.by}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </EntgraModal>
  );
}

export default EntgraLifeCycleManagement;
