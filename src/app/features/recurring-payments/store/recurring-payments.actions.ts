import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { RecurringPayment } from '../../shared/finance-data';

export const RecurringPaymentsActions = createActionGroup({
  source: 'Recurring Payments',
  events: {
    'Load Recurring Payments': emptyProps(),
    'Load Recurring Payments Success': props<{ items: ReadonlyArray<RecurringPayment> }>(),
    'Load Recurring Payments Failure': props<{ error: string }>()
  }
});
