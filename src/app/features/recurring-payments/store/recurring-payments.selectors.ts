import { createFeatureSelector, createSelector } from '@ngrx/store';
import {
  recurringPaymentsFeatureKey,
  RecurringPaymentsState
} from './recurring-payments.model';

export const selectRecurringPaymentsState = createFeatureSelector<RecurringPaymentsState>(
  recurringPaymentsFeatureKey
);

export const selectRecurringPayments = createSelector(
  selectRecurringPaymentsState,
  (state) => state.items
);
export const selectRecurringPaymentsLoading = createSelector(
  selectRecurringPaymentsState,
  (state) => state.loading
);
export const selectRecurringPaymentsError = createSelector(
  selectRecurringPaymentsState,
  (state) => state.error
);
