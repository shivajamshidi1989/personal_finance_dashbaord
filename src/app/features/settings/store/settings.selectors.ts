import { createFeatureSelector, createSelector } from '@ngrx/store';
import { settingsFeatureKey, SettingsState } from './settings.model';

export const selectSettingsState = createFeatureSelector<SettingsState>(settingsFeatureKey);

export const selectSettings = createSelector(selectSettingsState, (state) => state.items);
export const selectSettingsLoading = createSelector(selectSettingsState, (state) => state.loading);
export const selectSettingsError = createSelector(selectSettingsState, (state) => state.error);
