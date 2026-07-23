import { createReducer, on } from '@ngrx/store';
import { TransactionsActions } from './transactions.actions';
import { TransactionsState, initialTransactionsState } from './transactions.model';

export const transactionsReducer = createReducer<TransactionsState>(
  initialTransactionsState,
  on(TransactionsActions.loadTransactions, (state) => ({ ...state, loading: true, error: null })),
  on(TransactionsActions.loadTransactionsSuccess, (state, { items }) => ({ ...state, items, loading: false })),
  on(TransactionsActions.loadTransactionsFailure, (state, { error }) => ({ ...state, loading: false, error }))
);
