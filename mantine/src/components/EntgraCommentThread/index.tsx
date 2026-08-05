import React, { useState } from 'react';
import { Textarea } from '@mantine/core';
import { EntgraAvatar } from '../EntgraAvatar';
import { cx } from '../../utils/cx';
import styles from './styles.module.css';
import type { EntgraCommentThreadProps } from './types';

/**
 * Threaded discussion on a record — author avatar, timestamp, comment body,
 * and a composer at the bottom. The pattern behind case notes and internal
 * collaboration.
 */
export function EntgraCommentThread({
  comments,
  currentUser,
  placeholder = 'Write a comment…',
  submitLabel = 'Send',
  value,
  defaultValue,
  onChange,
  onSubmit,
  emptyMessage = 'No comments yet.',
  className,
  style,
}: EntgraCommentThreadProps) {
  const isControlled = value !== undefined;
  const [internalValue, setInternalValue] = useState(defaultValue ?? '');
  const draft = isControlled ? value! : internalValue;

  const setDraft = (next: string) => {
    if (!isControlled) setInternalValue(next);
    onChange?.(next);
  };

  const handleSubmit = () => {
    const trimmed = draft.trim();
    if (!trimmed) return;
    onSubmit?.(trimmed);
    if (!isControlled) setInternalValue('');
  };

  return (
    <div className={cx(styles.thread, className)} style={style}>
      <div className={styles.list}>
        {comments.length === 0 && <div className={styles.empty}>{emptyMessage}</div>}
        {comments.map((c) => (
          <div className={styles.comment} key={c.id ?? `${c.author}-${c.timestamp}`}>
            <EntgraAvatar size="sm" initials={c.initials} src={c.avatarSrc} alt={c.author} accent={c.accent} />
            <div className={styles.commentBody}>
              <div className={styles.commentHeader}>
                <span className={styles.author}>{c.author}</span>
                <span className={styles.timestamp}>{c.timestamp}</span>
              </div>
              <p className={styles.text}>{c.body}</p>
            </div>
          </div>
        ))}
      </div>
      <div className={styles.composer}>
        <EntgraAvatar size="xs" initials={currentUser?.initials} src={currentUser?.avatarSrc} />
        <Textarea
          className={styles.field}
          classNames={{ input: styles.textarea }}
          placeholder={placeholder}
          value={draft}
          autosize
          minRows={1}
          maxRows={5}
          onChange={(e) => setDraft(e.currentTarget.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              handleSubmit();
            }
          }}
        />
        <button type="button" className={styles.sendBtn} disabled={!draft.trim()} onClick={handleSubmit}>
          {submitLabel}
        </button>
      </div>
    </div>
  );
}

export default EntgraCommentThread;
