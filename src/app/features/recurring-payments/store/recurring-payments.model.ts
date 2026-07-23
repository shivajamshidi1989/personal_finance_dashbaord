import { RecurringPayment } from '../../shared/finance-data';

export const recurringPaymentsFeatureKey = 'recurringPayments';

export interface RecurringPaymentsState {
  readonly items: ReadonlyArray<RecurringPayment>;
  readonly loading: boolean;
  readonly error: string | null;
}

export const initialRecurringPaymentsState: RecurringPaymentsState = {
  items: [],
  loading: false,
  error: null
};
