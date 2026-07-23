import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { Account } from '../../shared/finance-data';

export const AccountsActions = createActionGroup({
  source: 'Accounts',
  events: {
    'Load Accounts': emptyProps(),
    'Load Accounts Success': props<{ items: ReadonlyArray<Account> }>(),
    'Load Accounts Failure': props<{ error: string }>()
  }
});
