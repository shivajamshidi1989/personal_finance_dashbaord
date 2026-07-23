import { createFeatureSelector, createSelector } from '@ngrx/store';
import { budgetsFeatureKey, BudgetsState } from './budgets.model';

export const selectBudgetsState = createFeatureSelector<BudgetsState>(budgetsFeatureKey);

export const selectBudgets = createSelector(selectBudgetsState, (state) => state.items);
export const selectBudgetsLoading = createSelector(selectBudgetsState, (state) => state.loading);
export const selectBudgetsError = createSelector(selectBudgetsState, (state) => state.error);
