# EntgraOrgSelectors

`EntgraCompanySelector` and `EntgraCurrencySelector` — multi-entity switches
for organisations running several companies and currencies.

## Import

```tsx
import { EntgraCompanySelector, EntgraCurrencySelector } from '@entgra-ui/mantine';
```

## Description

Both render the same trigger shape (logo/initials tile, name, caption,
chevron) that opens a Mantine `Menu` of the same rows. `EntgraCompanySelector`
switches the active entity for orgs running several companies.
`EntgraCurrencySelector` switches the active currency and shows a live/example
exchange rate next to every option, not just the trigger.

## Basic example

```tsx
<EntgraCompanySelector
  companies={[
    { id: 'leco', name: 'LECO (Pvt) Ltd', subtitle: 'Western Province', initials: 'LE' },
    { id: 'ceb', name: 'CEB', subtitle: 'National' },
  ]}
  value={companyId}
  onChange={setCompanyId}
/>

<EntgraCurrencySelector
  currencies={[
    { code: 'LKR', name: 'Sri Lankan Rupee', symbol: '₨', rate: '1 USD = 298.40 LKR' },
    { code: 'USD', name: 'US Dollar', symbol: '$', rate: '1 USD = 1.00 USD' },
  ]}
  value={currency}
  onChange={setCurrency}
/>
```

## EntgraCompanySelector props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `companies` | `EntgraCompanyOption[]` | — | **Required.** `{ id, name, subtitle?, initials?, logoSrc? }`. |
| `value` / `defaultValue` | `string` | first company | Controlled/uncontrolled active company id. |
| `onChange` | `(id: string) => void` | — | Fires on selection. |
| `label` | `string` | `'Active company'` | Small caption above the trigger. |

## EntgraCurrencySelector props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `currencies` | `EntgraCurrencyOption[]` | — | **Required.** `{ code, name, symbol?, rate? }`. |
| `value` / `defaultValue` | `string` | first currency | Controlled/uncontrolled active currency code. |
| `onChange` | `(code: string) => void` | — | Fires on selection. |
| `label` | `string` | `'Currency'` | Small caption above the trigger. |

## Customization

- `rate` is a precomputed string you own (`"1 USD = 298.40 LKR"`) — the component doesn't fetch or format rates itself.
- Both cards are `width: 320px` by default; pass `className`/`style` to fit a header bar instead of a standalone card.

## TypeScript

```tsx
import type { EntgraCompanySelectorProps, EntgraCurrencySelectorProps, EntgraCompanyOption, EntgraCurrencyOption } from '@entgra-ui/mantine';
```

## Related components

- [`EntgraAppHeader`](../EntgraAppHeader/README.md) — typical mount point for both selectors
- [`EntgraDropdownMenu`](../EntgraDropdownMenu/README.md) — the general-purpose dropdown these selectors specialize
