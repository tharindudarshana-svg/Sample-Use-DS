# EntgraMegaMenu

A wide dropdown grouping many destinations into labelled columns, for deep
in-app navigation.

## Import

```tsx
import { EntgraMegaMenu } from '@entgra-ui/mantine';
```

## Description

For products with navigation too deep for a simple menu. Groups links into
labelled columns and can end with a highlighted help panel. Renders inside a
`Popover` triggered by a text button by default; pass `disablePopover` to
embed the panel inline under your own header nav item.

## Basic example

```tsx
<EntgraMegaMenu
  triggerLabel="Billing"
  columns={[
    {
      id: 'billing',
      label: 'Billing',
      links: [
        { id: 'docket', label: 'Observation docket' },
        { id: 'search', label: 'Bill search' },
        { id: 'details', label: 'Bill details' },
      ],
    },
    {
      id: 'reports',
      label: 'Reports',
      links: [{ id: 'ro', label: 'RO performance' }],
    },
  ]}
  helpPanel={{ title: 'Need a hand?', body: 'Browse the guides or reach the support desk.', linkLabel: 'Open help center' }}
  onLinkClick={(link) => navigate(link.id)}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `columns` | `EntgraMegaMenuColumn[]` | — | **Required.** `{ id, label, links: { id, label, href?, onClick? }[] }`. |
| `helpPanel` | `EntgraMegaMenuHelpPanel` | — | Optional trailing highlighted panel `{ title, body, linkLabel, href?, onLinkClick? }`. |
| `onLinkClick` | `(link, column) => void` | — | Fires on any link click (after the link's own `onClick`), closes the popover. |
| `disablePopover` | `boolean` | `false` | Renders the panel inline with no `Popover` wrapper. |
| `trigger` | `ReactNode` | — | Custom trigger element. Defaults to a text button showing `triggerLabel`. |
| `triggerLabel` | `string` | `'Products'` | Default trigger's label. |
| `opened` / `defaultOpened` | `boolean` | `false` | Controlled/uncontrolled popover open state. |
| `onOpenChange` | `(opened: boolean) => void` | — | Fires when the popover opens or closes. |

## Customization

- Columns use `auto-fit`/`minmax(200px, 1fr)`, so the panel reflows as
  columns are added or the viewport narrows.
- Pass `href` on links/help panel for real anchor navigation; omit it to
  treat them as pure actions (`onClick`/`onLinkClick`).

## TypeScript

```tsx
import type { EntgraMegaMenuProps, EntgraMegaMenuColumn, EntgraMegaMenuLink } from '@entgra-ui/mantine';
```

## Related components

- [`EntgraModuleSwitcher`](../EntgraModuleSwitcher/README.md) — app launcher grid for suite-level navigation
