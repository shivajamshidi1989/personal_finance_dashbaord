import { createFeatureSelector, createSelector } from '@ngrx/store';
import { dashboardFeatureKey, DashboardState } from './dashboard.model';

export const selectDashboardState = createFeatureSelector<DashboardState>(dashboardFeatureKey);

export const selectDashboardData = createSelector(selectDashboardState, (state) => state.data);
export const selectDashboardLoading = createSelector(selectDashboardState, (state) => state.loading);
export const selectDashboardError = createSelector(selectDashboardState, (state) => state.error);
