import { Transaction } from '../../shared/finance-data';

export const transactionsFeatureKey = 'transactions';

export interface TransactionsState {
  readonly items: ReadonlyArray<Transaction>;
  readonly loading: boolean;
  readonly error: string | null;
}

export const initialTransactionsState: TransactionsState = {
  items: [],
  loading: false,
  error: null
};
