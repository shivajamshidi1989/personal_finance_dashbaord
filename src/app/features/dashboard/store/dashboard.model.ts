import { Account, Transaction } from '../../shared/finance-data';

export const dashboardFeatureKey = 'dashboard';

export interface DashboardData {
  readonly accounts: ReadonlyArray<Account>;
  readonly transactions: ReadonlyArray<Transaction>;
}

export interface DashboardState {
  readonly data: DashboardData | null;
  readonly loading: boolean;
  readonly error: string | null;
}

export const initialDashboardState: DashboardState = {
  data: null,
  loading: false,
  error: null
};
