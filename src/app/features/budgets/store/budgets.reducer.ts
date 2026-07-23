import { createReducer, on } from '@ngrx/store';
import { BudgetsActions } from './budgets.actions';
import { BudgetsState, initialBudgetsState } from './budgets.model';

export const budgetsReducer = createReducer<BudgetsState>(
  initialBudgetsState,
  on(BudgetsActions.loadBudgets, (state) => ({ ...state, loading: true, error: null })),
  on(BudgetsActions.loadBudgetsSuccess, (state, { items }) => ({ ...state, items, loading: false })),
  on(BudgetsActions.loadBudgetsFailure, (state, { error }) => ({ ...state, loading: false, error }))
);
