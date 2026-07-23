import { createReducer, on } from '@ngrx/store';
import { DashboardActions } from './dashboard.actions';
import { DashboardState, initialDashboardState } from './dashboard.model';

export const dashboardReducer = createReducer<DashboardState>(
  initialDashboardState,
  on(DashboardActions.loadDashboard, (state) => ({ ...state, loading: true, error: null })),
  on(DashboardActions.loadDashboardSuccess, (state, { data }) => ({
    ...state,
    data,
    loading: false
  })),
  on(DashboardActions.loadDashboardFailure, (state, { error }) => ({ ...state, loading: false, error }))
);
