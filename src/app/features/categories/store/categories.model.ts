import { Category } from '../../shared/finance-data';

export const categoriesFeatureKey = 'categories';

export interface CategoriesState {
  readonly items: ReadonlyArray<Category>;
  readonly loading: boolean;
  readonly error: string | null;
}

export const initialCategoriesState: CategoriesState = {
  items: [],
  loading: false,
  error: null
};
