import { createFeatureSelector, createSelector } from '@ngrx/store';
import { savingsGoalsFeatureKey, SavingsGoalsState } from './savings-goals.model';

export const selectSavingsGoalsState = createFeatureSelector<SavingsGoalsState>(
  savingsGoalsFeatureKey
);

export const selectSavingsGoals = createSelector(selectSavingsGoalsState, (state) => state.items);
export const selectSavingsGoalsLoading = createSelector(
  selectSavingsGoalsState,
  (state) => state.loading
);
export const selectSavingsGoalsError = createSelector(
  selectSavingsGoalsState,
  (state) => state.error
);
