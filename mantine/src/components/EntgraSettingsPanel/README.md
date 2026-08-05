# EntgraSettingsPanel

The configuration surface — a settings nav on the left, grouped rows of
controls on the right.

## Import

```tsx
import { EntgraSettingsPanel } from '@entgra-ui/mantine';
```

## Description

A left nav list switches which section is "active" (you own the switching —
pass the matching `sections` for the active nav item, or render all sections
and let this component just track which nav item is highlighted). Each
section is a list of rows; each row is a label, an optional description, and
a `control` slot — pass any Entgra control (`EntgraSwitch`, `EntgraFormField`,
a `Select`) as `control`.

## Basic example

```tsx
<EntgraSettingsPanel
  navItems={[{ id: 'general', label: 'General' }, { id: 'notifications', label: 'Notifications' }, { id: 'security', label: 'Security' }]}
  activeNavItem={activeNav}
  onNavChange={setActiveNav}
  sections={[
    {
      rows: [
        { label: 'Organisation name', description: 'Shown on printed bills and reports.', control: <EntgraFormField value={orgName} onChange={setOrgName} /> },
        { label: 'Default timezone', description: 'Used for scheduling and timestamps.', control: <EntgraFormField type="select" value={tz} onChange={setTz} options={tzOptions} /> },
        { label: 'Estimated-bill flagging', description: 'Warn when a bill is based on an estimate.', control: <EntgraSwitch checked={flagEstimates} onChange={setFlagEstimates} /> },
      ],
    },
  ]}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `navItems` | `EntgraSettingsNavItem[]` | — | **Required.** `{ id, label }`. |
| `activeNavItem` | `string` | first nav item | Highlighted nav item id. |
| `onNavChange` | `(id: string) => void` | — | Fires on nav click — swap `sections` accordingly. |
| `sections` | `EntgraSettingsSection[]` | — | **Required.** `{ title?, rows: { label, description?, control }[] }`. |

## Customization

- Omit `section.title` (the default) to match the source's untitled row groups; set it when you have multiple logical groups under one nav item.
- The row layout wraps (`flex-wrap`) so a wide control (e.g. a `Select`) drops to its own line on narrow viewports instead of overflowing.

## TypeScript

```tsx
import type { EntgraSettingsPanelProps, EntgraSettingsSection, EntgraSettingsRow, EntgraSettingsNavItem } from '@entgra-ui/mantine';
```

## Related components

- [`EntgraSelectionControls`](../EntgraSelectionControls/README.md) — `EntgraSwitch` is the most common row control
- [`EntgraSidebar`](../EntgraSidebar/README.md) — the app-level nav pattern this panel's left column echoes at a smaller scale
