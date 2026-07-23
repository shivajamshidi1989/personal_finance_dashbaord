import { createReducer, on } from '@ngrx/store';
import { RecurringPaymentsActions } from './recurring-payments.actions';
import {
  RecurringPaymentsState,
  initialRecurringPaymentsState
} from './recurring-payments.model';

export const recurringPaymentsReducer = createReducer<RecurringPaymentsState>(
  initialRecurringPaymentsState,
  on(RecurringPaymentsActions.loadRecurringPayments, (state) => ({
    ...state,
    loading: true,
    error: null
  })),
  on(RecurringPaymentsActions.loadRecurringPaymentsSuccess, (state, { items }) => ({
    ...state,
    items,
    loading: false
  })),
  on(RecurringPaymentsActions.loadRecurringPaymentsFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error
  }))
);
