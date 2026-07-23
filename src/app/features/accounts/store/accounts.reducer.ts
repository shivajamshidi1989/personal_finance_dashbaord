import { createReducer, on } from '@ngrx/store';
import { AccountsActions } from './accounts.actions';
import { AccountsState, initialAccountsState } from './accounts.model';

export const accountsReducer = createReducer<AccountsState>(
  initialAccountsState,
  on(AccountsActions.loadAccounts, (state) => ({ ...state, loading: true, error: null })),
  on(AccountsActions.loadAccountsSuccess, (state, { items }) => ({ ...state, items, loading: false })),
  on(AccountsActions.loadAccountsFailure, (state, { error }) => ({ ...state, loading: false, error }))
);
