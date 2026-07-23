import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { Transaction } from '../../shared/finance-data';

export const TransactionsActions = createActionGroup({
  source: 'Transactions',
  events: {
    'Load Transactions': emptyProps(),
    'Load Transactions Success': props<{ items: ReadonlyArray<Transaction> }>(),
    'Load Transactions Failure': props<{ error: string }>()
  }
});
