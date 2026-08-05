# EntgraNotificationInbox

The dropdown panel behind a header bell icon: grouped notifications, unread
markers, quick filters, and a mark-all-read action.

## Import

```tsx
import { EntgraNotificationInbox } from '@entgra-ui/mantine';
```

## Description

Renders the notification list only — a header with "Mark all read", a row of
filter pills, and the notification rows themselves (accent dot + tinted
background for unread). Wire it into your own trigger: a Mantine
`Popover`/`Menu` anchored to the bell icon on `EntgraAppHeader`, typically.

## Basic example

```tsx
<Popover opened={open} onChange={setOpen} position="bottom-end" withArrow shadow="md">
  <Popover.Target>
    <EntgraIconButton icon={IconBell} aria-label="Notifications" onClick={() => setOpen((o) => !o)} />
  </Popover.Target>
  <Popover.Dropdown p={0}>
    <EntgraNotificationInbox
      notifications={[
        { id: '1', message: <><strong>Payment received</strong> — LKR 4,165 on account 1234567890</>, timestamp: '2h ago', read: false },
        { id: '2', message: <><strong>Priya S.</strong> mentioned you on CPL-014</>, timestamp: '3h ago', read: false, type: 'mentions' },
        { id: '3', message: 'Meter reading due for 3 accounts', timestamp: 'Yesterday', read: true },
      ]}
      onMarkAllRead={markAllRead}
      onNotificationClick={openNotification}
    />
  </Popover.Dropdown>
</Popover>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `notifications` | `EntgraNotificationItem[]` | — | **Required.** `{ id, message, timestamp, read?, type? }`. |
| `filters` | `EntgraNotificationFilterOption[]` | All / Unread / Mentions | Filter pills. `'all'` and `'unread'` are handled automatically; any other `value` matches `notification.type`. |
| `activeFilter` / `defaultActiveFilter` | `string` | first filter | Controlled/uncontrolled active pill. |
| `onFilterChange` | `(value: string) => void` | — | Fires on pill change. |
| `onMarkAllRead` | `() => void` | — | Fires from the header action; disabled when nothing is unread. |
| `onNotificationClick` | `(id: string) => void` | — | Fires when a row is clicked. |
| `title` | `string` | `'Notifications'` | Panel header text. |
| `markAllLabel` | `string` | `'Mark all read'` | Header action text. |
| `emptyMessage` | `string` | `"You're all caught up."` | Shown when the active filter has no rows. |

## Customization

- Pass a JSX fragment (e.g. `<><strong>…</strong> — rest of the sentence</>`) as `message` to bold the lead-in, matching the source's mixed-weight copy.
- Group notifications yourself by interleaving date-header rows into the array before passing it in, if you want visible "Today"/"Yesterday" separators.

## TypeScript

```tsx
import type { EntgraNotificationInboxProps, EntgraNotificationItem, EntgraNotificationFilterOption } from '@entgra-ui/mantine';
```

## Related components

- [`EntgraAppHeader`](../EntgraAppHeader/README.md) — hosts the bell icon this panel drops down from
- [`EntgraToast`](../EntgraToast/README.md) — for one-off, transient feedback rather than a persistent inbox
