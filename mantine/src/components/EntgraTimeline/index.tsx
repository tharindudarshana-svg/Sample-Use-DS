import React from 'react';
import { cx } from '../../utils/cx';
import styles from './styles.module.css';
import type { EntgraTimelineProps } from './types';

/** Border color for non-accent nodes, stepping down the ash ramp the further back the event is. */
const ASH_RAMP = ['var(--entgra-ash-300)', 'var(--entgra-ash-200)', 'var(--entgra-ash-100)', 'var(--entgra-ash-50)'];

/**
 * Chronological activity feed — audit history, record activity, status
 * changes. A connecting rail ties events together; the newest sits on top
 * with the filled accent node, older events step down the ash ramp.
 */
export function EntgraTimeline({ events, className, style }: EntgraTimelineProps) {
  return (
    <div className={cx(styles.card, className)} style={style}>
      {events.map((event, i) => {
        const isAccent = event.accent ?? i === 0;
        const isLast = i === events.length - 1;
        const ramp = ASH_RAMP[Math.min(i - 1, ASH_RAMP.length - 1)];
        return (
          <div key={event.id} className={styles.item}>
            <div className={styles.rail}>
              <span
                className={cx(styles.node, isAccent && styles.nodeAccent)}
                style={!isAccent ? { borderColor: ramp } : undefined}
              />
              {!isLast && <span className={styles.railLine} />}
            </div>
            <div className={cx(styles.content, isLast && styles.contentLast)}>
              <div className={styles.title}>{event.title}</div>
              <div className={styles.meta}>{event.meta}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default EntgraTimeline;
