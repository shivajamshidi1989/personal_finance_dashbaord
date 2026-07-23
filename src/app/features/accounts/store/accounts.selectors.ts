import { createFeatureSelector, createSelector } from '@ngrx/store';
import { accountsFeatureKey, AccountsState } from './accounts.model';

export const selectAccountsState = createFeatureSelector<AccountsState>(accountsFeatureKey);

export const selectAccounts = createSelector(selectAccountsState, (state) => state.items);
export const selectAccountsLoading = createSelector(selectAccountsState, (state) => state.loading);
export const selectAccountsError = createSelector(selectAccountsState, (state) => state.error);
