import { createReducer, on } from '@ngrx/store';
import { CategoriesActions } from './categories.actions';
import { CategoriesState, initialCategoriesState } from './categories.model';

export const categoriesReducer = createReducer<CategoriesState>(
  initialCategoriesState,
  on(CategoriesActions.loadCategories, (state) => ({ ...state, loading: true, error: null })),
  on(CategoriesActions.loadCategoriesSuccess, (state, { items }) => ({ ...state, items, loading: false })),
  on(CategoriesActions.loadCategoriesFailure, (state, { error }) => ({ ...state, loading: false, error }))
);
