import React from 'react';
import { Menu, Progress } from '@mantine/core';
import { IconArrowsRightLeft, IconCheck } from '@tabler/icons-react';
import { EntgraPriorityFlag } from '../EntgraPriorityAndRibbons';
import { cx } from '../../utils/cx';
import styles from './styles.module.css';
import type { EntgraKanbanBoardProps } from './types';

const DOT_RAMP = ['var(--entgra-ash-400)', 'var(--entgra-accent)', 'var(--entgra-success)', 'var(--entgra-warning)', 'var(--entgra-danger)'];

function Assignee({ initials, src }: { initials: string; src?: string }) {
  return (
    <span className={styles.assignee}>
      {src ? <img src={src} alt={initials} className={styles.assigneeImg} /> : initials}
    </span>
  );
}

/**
 * Pipeline view for work that moves through stages — orders, tickets, work
 * orders. Columns count their cards; cards carry a priority flag and an
 * assignee slot. Moving a card between columns is a menu pick, not drag and
 * drop — pass `onMoveCard` to wire it up.
 */
export function EntgraKanbanBoard<T = any>({
  columns,
  onMoveCard,
  onCardSelect,
  renderCard,
  className,
  style,
}: EntgraKanbanBoardProps<T>) {
  return (
    <div className={cx(styles.board, className)} style={style}>
      {columns.map((column, colIndex) => (
        <div key={column.id} className={styles.column}>
          <div className={styles.columnHeader}>
            <span className={styles.columnTitle}>
              {column.title} <span className={styles.columnCount}>{column.cards.length}</span>
            </span>
            <span className={styles.columnDot} style={{ background: column.dotColor ?? DOT_RAMP[colIndex % DOT_RAMP.length] }} />
          </div>

          {column.cards.map((card) => (
            <div
              key={card.id}
              className={cx(styles.card, card.done && styles.cardDone)}
              onClick={() => onCardSelect?.(card, column)}
            >
              {renderCard ? (
                renderCard(card, column)
              ) : (
                <>
                  <div className={styles.cardTop}>
                    <span className={cx(styles.cardTitle, card.done && styles.cardTitleDone)}>{card.title}</span>
                    {card.done ? (
                      <IconCheck size={15} stroke={2.5} className={styles.doneIcon} />
                    ) : card.priority ? (
                      <EntgraPriorityFlag level={card.priority} size="sm" />
                    ) : null}
                  </div>
                  {card.meta && <div className={styles.cardMeta}>{card.meta}</div>}
                  {typeof card.progress === 'number' && (
                    <Progress value={card.progress} color="var(--entgra-accent)" size={5} radius="xl" className={styles.progress} />
                  )}
                  {(card.assignee || onMoveCard) && !card.done && (
                    <div className={styles.cardBottom}>
                      {card.assignee ? <Assignee {...card.assignee} /> : <span />}
                      {onMoveCard && columns.length > 1 && (
                        <Menu withinPortal position="bottom-end" shadow="md" classNames={{ dropdown: styles.menuDropdown, item: styles.menuItem }}>
                          <Menu.Target>
                            <button
                              type="button"
                              aria-label="Move card to another column"
                              className={styles.moveBtn}
                              onClick={(e) => e.stopPropagation()}
                            >
                              <IconArrowsRightLeft size={13} />
                            </button>
                          </Menu.Target>
                          <Menu.Dropdown>
                            {columns
                              .filter((c) => c.id !== column.id)
                              .map((target) => (
                                <Menu.Item key={target.id} onClick={() => onMoveCard(card.id, column.id, target.id)}>
                                  Move to {target.title}
                                </Menu.Item>
                              ))}
                          </Menu.Dropdown>
                        </Menu>
                      )}
                    </div>
                  )}
                </>
              )}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export default EntgraKanbanBoard;
