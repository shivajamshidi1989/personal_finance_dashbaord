import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { SavingsGoal } from '../../shared/finance-data';

export const SavingsGoalsActions = createActionGroup({
  source: 'Savings Goals',
  events: {
    'Load Savings Goals': emptyProps(),
    'Load Savings Goals Success': props<{ items: ReadonlyArray<SavingsGoal> }>(),
    'Load Savings Goals Failure': props<{ error: string }>()
  }
});
