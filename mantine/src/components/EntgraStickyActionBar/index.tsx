import React from 'react';
import { EntgraButton } from '../EntgraButton';
import { cx } from '../../utils/cx';
import styles from './styles.module.css';
import type { EntgraStickyActionBarProps } from './types';

/**
 * Save/cancel bar pinned to the bottom of long forms so the primary action
 * stays in reach while the form scrolls above it. Save disables itself
 * whenever there's nothing to save — pass `dirty` from your form state.
 */
export function EntgraStickyActionBar({
  dirty = false,
  onSave,
  onDiscard,
  saveLabel = 'Save changes',
  discardLabel = 'Discard',
  unsavedLabel = 'Unsaved changes',
  loading = false,
  saveDisabled = false,
  sticky = true,
  className,
  style,
}: EntgraStickyActionBarProps) {
  return (
    <div className={cx(styles.bar, sticky && styles.sticky, className)} style={style}>
      <span className={cx(styles.status, !dirty && styles.statusHidden)}>
        <span className={styles.dot} />
        {unsavedLabel}
      </span>
      <div className={styles.actions}>
        <EntgraButton variant="secondary" size="md" disabled={loading} onClick={onDiscard}>
          {discardLabel}
        </EntgraButton>
        <EntgraButton variant="primary" size="md" loading={loading} disabled={saveDisabled || !dirty} onClick={onSave}>
          {saveLabel}
        </EntgraButton>
      </div>
    </div>
  );
}

export default EntgraStickyActionBar;
