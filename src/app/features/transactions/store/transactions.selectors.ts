import { createFeatureSelector, createSelector } from '@ngrx/store';
import { transactionsFeatureKey, TransactionsState } from './transactions.model';

export const selectTransactionsState =
  createFeatureSelector<TransactionsState>(transactionsFeatureKey);

export const selectTransactions = createSelector(selectTransactionsState, (state) => state.items);
export const selectTransactionsLoading = createSelector(
  selectTransactionsState,
  (state) => state.loading
);
export const selectTransactionsError = createSelector(
  selectTransactionsState,
  (state) => state.error
);
