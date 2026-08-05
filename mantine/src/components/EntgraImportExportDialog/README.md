# EntgraImportExportDialog

The CSV/Excel bridge: a column-mapping step for import, a format picker for
export.

## Import

```tsx
import { EntgraImportExportDialog } from '@entgra-ui/mantine';
```

## Description

One component, two modes. `mode="import"` lists each source-file header next
to a Select of your system fields (with a "— Skip —" option) and a row
count/Import action. `mode="export"` lists selectable format cards
(CSV/Excel/PDF, or your own list) and a Download action. Content only — wrap
either mode in `Modal`/`Drawer` for a true dialog.

## Basic example

```tsx
<EntgraImportExportDialog
  mode="import"
  fileName="accounts-jan.csv"
  rowCount={4972}
  fieldOptions={[{ value: 'account_no', label: 'Account Number' }, { value: 'holder', label: 'Account Holder' }]}
  mappings={mappings}
  onMappingChange={(i, field) => updateMapping(i, field)}
  onCancel={close}
  onImport={runImport}
/>

<EntgraImportExportDialog
  mode="export"
  exportFormat={format}
  onExportFormatChange={setFormat}
  onExport={runExport}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `mode` | `'import' \| 'export'` | — | **Required.** |
| `fileName` / `rowCount` | `string` / `number` | — | Import: shown under the title. |
| `mappings` | `EntgraImportColumnMapping[]` | `[]` | Import: `{ sourceHeader, targetField }` per row. |
| `fieldOptions` | `EntgraOption[]` | `[]` | Import: system fields offered per row. |
| `onMappingChange` | `(index, targetField) => void` | — | Import: fires when a row's Select changes. |
| `onCancel` / `onImport` | `() => void` | — | Import: footer actions. |
| `importLabel` | `string` | `Import {rowCount} rows` | Import button text. |
| `skipOptionLabel` | `string` | `'— Skip —'` | Leading option in each row's Select. |
| `exportFormats` | `EntgraExportFormatOption[]` | CSV / Excel / PDF | Export: `{ value, label, description? }`. |
| `exportFormat` / `defaultExportFormat` | `string` | first format | Export: controlled/uncontrolled selected format. |
| `onExportFormatChange` | `(value: string) => void` | — | Export: fires on format change. |
| `onExport` | `() => void` | — | Export: Download button. |
| `downloadLabel` | `string` | `'Download'` | Export button text. |

## Customization

- Both modes cap at `max-width: 460px`; place two side by side in a `grid-template-columns: repeat(auto-fit, minmax(280px, 1fr))` wrapper to match the source's paired layout.
- Pass your own `exportFormats` (e.g. add a `'json'` option) — the radio list has no hardcoded formats besides the default.

## TypeScript

```tsx
import type { EntgraImportExportDialogProps, EntgraImportColumnMapping, EntgraExportFormatOption } from '@entgra-ui/mantine';
```

## Related components

- [`EntgraFormField`](../EntgraFormField/README.md) — the underlying select styling this dialog's mapping row builds on
- [`EntgraModal`](../EntgraModal/README.md) — wrap either mode in a modal for a true import/export dialog
