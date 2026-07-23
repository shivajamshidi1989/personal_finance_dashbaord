import { createFeatureSelector, createSelector } from '@ngrx/store';
import { reportsFeatureKey, ReportsState } from './reports.model';

export const selectReportsState = createFeatureSelector<ReportsState>(reportsFeatureKey);

export const selectReportsData = createSelector(selectReportsState, (state) => state.data);
export const selectReportsLoading = createSelector(selectReportsState, (state) => state.loading);
export const selectReportsError = createSelector(selectReportsState, (state) => state.error);
