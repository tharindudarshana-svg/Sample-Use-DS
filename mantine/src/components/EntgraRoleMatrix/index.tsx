import React from 'react';
import { IconCheck } from '@tabler/icons-react';
import { cx } from '../../utils/cx';
import styles from './styles.module.css';
import type { EntgraRoleMatrixProps } from './types';

/**
 * Grid of permissions (rows) against roles (columns) — the access-control
 * admin surface. Filled cells grant, empty cells deny; cells toggle on
 * click. The header row sticks to the top of the scroll container so wide
 * grids stay legible.
 */
export function EntgraRoleMatrix({
  permissions,
  roles,
  grants,
  onToggle,
  permissionColumnLabel = 'Permission',
  readOnly = false,
  className,
  style,
}: EntgraRoleMatrixProps) {
  return (
    <div className={cx(styles.card, className)} style={style}>
      <div className={styles.scroll}>
        <table className={styles.table}>
          <thead>
            <tr className={styles.theadRow}>
              <th className={styles.th}>{permissionColumnLabel}</th>
              {roles.map((r) => (
                <th key={r.id} className={cx(styles.th, styles.thRole)}>
                  {r.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {permissions.map((p) => (
              <tr className={styles.tr} key={p.id}>
                <td className={styles.tdLabel}>{p.label}</td>
                {roles.map((r) => {
                  const granted = !!grants[p.id]?.[r.id];
                  return (
                    <td className={styles.tdCell} key={r.id}>
                      <button
                        type="button"
                        className={cx(styles.cell, granted && styles.cellGranted)}
                        disabled={readOnly}
                        aria-pressed={granted}
                        aria-label={`${p.label} — ${r.label}: ${granted ? 'granted' : 'denied'}`}
                        onClick={() => onToggle?.(p.id, r.id)}
                      >
                        {granted && <IconCheck size={14} stroke={3} />}
                      </button>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default EntgraRoleMatrix;
