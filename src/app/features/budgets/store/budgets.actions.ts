import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { Budget } from '../../shared/finance-data';

export const BudgetsActions = createActionGroup({
  source: 'Budgets',
  events: {
    'Load Budgets': emptyProps(),
    'Load Budgets Success': props<{ items: ReadonlyArray<Budget> }>(),
    'Load Budgets Failure': props<{ error: string }>()
  }
});
