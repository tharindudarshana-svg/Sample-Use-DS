# EntgraRoleMatrix

A grid of permissions against roles — the admin surface for access control.

## Import

```tsx
import { EntgraRoleMatrix } from '@entgra-ui/mantine';
```

## Description

Renders permissions as rows and roles as pinned columns. A filled, accent
check cell grants; an empty cell denies. Every cell is a real toggle button —
click fires `onToggle(permissionId, roleId)` so you can flip the grant in
your own state (this component holds no state itself). The grid scrolls
horizontally with a sticky header when it's wider than its container.

## Basic example

```tsx
const [grants, setGrants] = useState(initialGrants); // Record<permissionId, Record<roleId, boolean>>

<EntgraRoleMatrix
  permissions={[{ id: 'bills.create', label: 'Create bills' }, { id: 'bills.void', label: 'Void bills' }]}
  roles={[{ id: 'admin', label: 'Admin' }, { id: 'manager', label: 'Manager' }, { id: 'officer', label: 'Officer' }, { id: 'viewer', label: 'Viewer' }]}
  grants={grants}
  onToggle={(permissionId, roleId) =>
    setGrants((g) => ({ ...g, [permissionId]: { ...g[permissionId], [roleId]: !g[permissionId]?.[roleId] } }))
  }
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `permissions` | `EntgraRoleMatrixPermission[]` | — | **Required.** `{ id, label }` rows. |
| `roles` | `EntgraRoleMatrixRole[]` | — | **Required.** `{ id, label }` columns. |
| `grants` | `Record<string, Record<string, boolean>>` | — | **Required.** `grants[permissionId][roleId]`. |
| `onToggle` | `(permissionId, roleId) => void` | — | Fires on cell click. |
| `permissionColumnLabel` | `string` | `'Permission'` | Header for the leftmost column. |
| `readOnly` | `boolean` | `false` | Disables every cell (view-only audit mode). |

## Customization

- The table has `min-width: 640px`; its wrapper scrolls horizontally on narrow viewports while the header row stays pinned via `position: sticky`.
- Pass `readOnly` for an audit/compare view where clicking shouldn't mutate anything.

## TypeScript

```tsx
import type { EntgraRoleMatrixProps, EntgraRoleMatrixRole, EntgraRoleMatrixPermission } from '@entgra-ui/mantine';
```

## Related components

- [`EntgraSettingsPanel`](../EntgraSettingsPanel/README.md) — typically the nav destination that hosts this matrix (e.g. Security section)
- [`EntgraSelectionControls`](../EntgraSelectionControls/README.md) — `EntgraCheckbox` for simpler binary settings that don't need a full matrix
