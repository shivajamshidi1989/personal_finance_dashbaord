import { Budget, Transaction } from '../../shared/finance-data';

export const reportsFeatureKey = 'reports';

export interface ReportsData {
  readonly budgets: ReadonlyArray<Budget>;
  readonly transactions: ReadonlyArray<Transaction>;
}

export interface ReportsState {
  readonly data: ReportsData | null;
  readonly loading: boolean;
  readonly error: string | null;
}

export const initialReportsState: ReportsState = {
  data: null,
  loading: false,
  error: null
};
