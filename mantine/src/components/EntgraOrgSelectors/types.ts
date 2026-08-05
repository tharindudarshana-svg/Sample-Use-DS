import type { EntgraPassthroughProps } from '../../utils/sharedTypes';

export interface EntgraCompanyOption {
  id: string;
  name: string;
  /** Small caption under the name, e.g. a region. */
  subtitle?: string;
  /** 1-2 letters shown in the leading tile when no `logoSrc`. */
  initials?: string;
  logoSrc?: string;
}

export interface EntgraCompanySelectorProps extends EntgraPassthroughProps {
  companies: EntgraCompanyOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (id: string) => void;
  /** @default 'Active company' */
  label?: string;
}

export interface EntgraCurrencyOption {
  code: string;
  name: string;
  /** e.g. `'₨'`. Falls back to `code`. */
  symbol?: string;
  /** Precomputed live/example rate line, e.g. `'1 USD = 298.40 LKR'`. */
  rate?: string;
}

export interface EntgraCurrencySelectorProps extends EntgraPassthroughProps {
  currencies: EntgraCurrencyOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (code: string) => void;
  /** @default 'Currency' */
  label?: string;
}
