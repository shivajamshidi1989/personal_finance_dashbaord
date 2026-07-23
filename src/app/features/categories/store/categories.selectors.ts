import { createFeatureSelector, createSelector } from '@ngrx/store';
import { categoriesFeatureKey, CategoriesState } from './categories.model';

export const selectCategoriesState = createFeatureSelector<CategoriesState>(categoriesFeatureKey);

export const selectCategories = createSelector(selectCategoriesState, (state) => state.items);
export const selectCategoriesLoading = createSelector(selectCategoriesState, (state) => state.loading);
export const selectCategoriesError = createSelector(selectCategoriesState, (state) => state.error);
