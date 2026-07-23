import { createReducer, on } from '@ngrx/store';
import { SettingsActions } from './settings.actions';
import { initialSettingsState, SettingsState } from './settings.model';

export const settingsReducer = createReducer<SettingsState>(
  initialSettingsState,
  on(SettingsActions.loadSettings, (state) => ({ ...state, loading: true, error: null })),
  on(SettingsActions.loadSettingsSuccess, (state, { items }) => ({ ...state, items, loading: false })),
  on(SettingsActions.loadSettingsFailure, (state, { error }) => ({ ...state, loading: false, error }))
);
