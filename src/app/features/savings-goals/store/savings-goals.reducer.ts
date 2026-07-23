import { createReducer, on } from '@ngrx/store';
import { SavingsGoalsActions } from './savings-goals.actions';
import { SavingsGoalsState, initialSavingsGoalsState } from './savings-goals.model';

export const savingsGoalsReducer = createReducer<SavingsGoalsState>(
  initialSavingsGoalsState,
  on(SavingsGoalsActions.loadSavingsGoals, (state) => ({ ...state, loading: true, error: null })),
  on(SavingsGoalsActions.loadSavingsGoalsSuccess, (state, { items }) => ({
    ...state,
    items,
    loading: false
  })),
  on(SavingsGoalsActions.loadSavingsGoalsFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error
  }))
);
