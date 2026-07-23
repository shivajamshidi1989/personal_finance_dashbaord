import { createReducer, on } from '@ngrx/store';
import { ReportsActions } from './reports.actions';
import { initialReportsState, ReportsState } from './reports.model';

export const reportsReducer = createReducer<ReportsState>(
  initialReportsState,
  on(ReportsActions.loadReports, (state) => ({ ...state, loading: true, error: null })),
  on(ReportsActions.loadReportsSuccess, (state, { data }) => ({ ...state, data, loading: false })),
  on(ReportsActions.loadReportsFailure, (state, { error }) => ({ ...state, loading: false, error }))
);
