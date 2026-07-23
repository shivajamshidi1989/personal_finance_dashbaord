import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { Category } from '../../shared/finance-data';

export const CategoriesActions = createActionGroup({
  source: 'Categories',
  events: {
    'Load Categories': emptyProps(),
    'Load Categories Success': props<{ items: ReadonlyArray<Category> }>(),
    'Load Categories Failure': props<{ error: string }>()
  }
});
