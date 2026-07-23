import { Account } from '../../shared/finance-data';

export const accountsFeatureKey = 'accounts';

export interface AccountsState {
  readonly items: ReadonlyArray<Account>;
  readonly loading: boolean;
  readonly error: string | null;
}

export const initialAccountsState: AccountsState = {
  items: [],
  loading: false,
  error: null
};
