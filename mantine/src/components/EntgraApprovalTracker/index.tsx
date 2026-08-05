import React from 'react';
import { IconCheck } from '@tabler/icons-react';
import { cx } from '../../utils/cx';
import styles from './styles.module.css';
import type { EntgraApprovalTrackerProps } from './types';

/**
 * Vertical tracker for a multi-approver chain: who signed off (check +
 * timestamp), who's next (current, accent-highlighted), who's still pending
 * (muted). One connecting rail runs through every step but the last.
 */
export function EntgraApprovalTracker({
  steps,
  approvedLabel = 'Approved',
  currentLabel = 'Awaiting',
  className,
  style,
}: EntgraApprovalTrackerProps) {
  return (
    <div className={cx(styles.tracker, className)} style={style}>
      {steps.map((step, i) => {
        const isLast = i === steps.length - 1;
        const heading =
          step.title ??
          (step.status === 'approved'
            ? `${approvedLabel} — ${step.approver}`
            : step.status === 'current'
              ? `${currentLabel} — ${step.approver}`
              : step.approver);

        return (
          <div className={styles.row} key={i}>
            <div className={styles.railCol}>
              <span
                className={cx(
                  styles.marker,
                  step.status === 'approved' && styles.markerApproved,
                  step.status === 'current' && styles.markerCurrent,
                  step.status === 'pending' && styles.markerPending,
                )}
              >
                {step.status === 'approved' ? <IconCheck size={15} stroke={3} /> : (step.stepNumber ?? i + 1)}
              </span>
              {!isLast && (
                <span
                  className={cx(styles.rail, step.status === 'approved' ? styles.railApproved : styles.railDefault)}
                />
              )}
            </div>
            <div className={cx(styles.body, !isLast && styles.bodyPad)}>
              <div className={styles.heading}>
                <span
                  className={cx(
                    styles.title,
                    step.status === 'current' && styles.titleCurrent,
                    step.status === 'pending' && styles.titlePending,
                  )}
                >
                  {heading}
                </span>
                {step.timestamp && (
                  <span className={cx(styles.timestamp, step.status === 'current' && styles.timestampCurrent)}>
                    {step.timestamp}
                  </span>
                )}
              </div>
              {step.note && (
                <div className={cx(styles.note, step.status === 'pending' && styles.notePending)}>{step.note}</div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default EntgraApprovalTracker;
