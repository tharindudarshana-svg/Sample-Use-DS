import React, { useEffect, useMemo, useState } from 'react';
import { Modal } from '@mantine/core';
import { IconSearch } from '@tabler/icons-react';
import { cx } from '../../utils/cx';
import { playEntgraSound } from '../../utils/sound';
import styles from './styles.module.css';
import type { EntgraCommandPaletteProps, EntgraCommandItem } from './types';

const UNGROUPED = '__entgra_ungrouped__';

/**
 * Global ⌘K/Ctrl+K quick-launch. Binds the shortcut itself via `useEffect`,
 * so mounting `<EntgraCommandPalette items={...} />` anywhere is enough to
 * wire it — no separate provider needed. Search input, grouped/filtered
 * results, and full arrow-key + Enter/Esc keyboard navigation.
 */
export function EntgraCommandPalette({
  items,
  open,
  onOpenChange,
  placeholder = 'Search or jump to…',
  emptyLabel = 'No results',
  showTrigger = true,
  withSound = true,
  disableShortcut = false,
  className,
  style,
}: EntgraCommandPaletteProps) {
  const [innerOpen, setInnerOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);

  const isOpen = open ?? innerOpen;

  const setOpen = (next: boolean) => {
    if (open === undefined) setInnerOpen(next);
    onOpenChange?.(next);
  };

  // Global ⌘K / Ctrl+K listener.
  useEffect(() => {
    if (disableShortcut) return;
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen(!isOpen);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, disableShortcut]);

  // Reset search state and play the open cue each time the palette opens.
  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setActiveIndex(0);
      if (withSound) playEntgraSound('notify');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((item) => {
      const haystack = [item.label, ...(item.keywords ?? [])].join(' ').toLowerCase();
      return haystack.includes(q);
    });
  }, [items, query]);

  const groups = useMemo(() => {
    const order: string[] = [];
    const byGroup = new Map<string, EntgraCommandItem[]>();
    for (const item of filtered) {
      const key = item.group ?? UNGROUPED;
      if (!byGroup.has(key)) {
        byGroup.set(key, []);
        order.push(key);
      }
      byGroup.get(key)!.push(item);
    }
    return order.map((key) => ({ group: key === UNGROUPED ? undefined : key, items: byGroup.get(key)! }));
  }, [filtered]);

  const clampedIndex = filtered.length === 0 ? -1 : Math.min(activeIndex, filtered.length - 1);

  const runItem = (item: EntgraCommandItem) => {
    item.onSelect?.();
    setOpen(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((i) => Math.min(i + 1, filtered.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (clampedIndex >= 0) runItem(filtered[clampedIndex]);
    } else if (e.key === 'Escape') {
      setOpen(false);
    }
  };

  return (
    <div className={className} style={style}>
      {showTrigger && (
        <button type="button" className={styles.trigger} onClick={() => setOpen(true)}>
          <span className={styles.triggerLeft}>
            <IconSearch size={16} className={styles.triggerIcon} />
            {placeholder}
          </span>
          <kbd className={styles.kbd}>⌘K</kbd>
        </button>
      )}

      <Modal
        opened={isOpen}
        onClose={() => setOpen(false)}
        withCloseButton={false}
        padding={0}
        radius={16}
        size={560}
        centered
        overlayProps={{ backgroundOpacity: 0.4, blur: 2 }}
        classNames={{ content: styles.modalContent, body: styles.modalBody }}
      >
        <div className={styles.searchRow}>
          <IconSearch size={16} className={styles.searchIcon} />
          <input
            autoFocus
            className={styles.searchInput}
            placeholder={placeholder}
            value={query}
            onChange={(e) => {
              setQuery(e.currentTarget.value);
              setActiveIndex(0);
            }}
            onKeyDown={handleKeyDown}
          />
          <kbd className={styles.kbdEsc}>Esc</kbd>
        </div>

        <div className={styles.results}>
          {filtered.length === 0 && <div className={styles.empty}>{emptyLabel}</div>}
          {groups.map((g) => (
            <div key={g.group ?? UNGROUPED} className={styles.group}>
              {g.group && <div className={styles.groupLabel}>{g.group}</div>}
              {g.items.map((item) => {
                const index = filtered.indexOf(item);
                const Icon = item.icon;
                return (
                  <div
                    key={item.id}
                    className={cx(styles.item, index === clampedIndex && styles.itemActive)}
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => runItem(item)}
                  >
                    <span className={styles.itemLeft}>
                      {Icon && <Icon size={15} />}
                      {item.label}
                    </span>
                    {item.shortcut && <span className={styles.shortcut}>{item.shortcut}</span>}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </Modal>
    </div>
  );
}

export default EntgraCommandPalette;
