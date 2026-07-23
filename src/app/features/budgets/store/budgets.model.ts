import { Budget } from '../../shared/finance-data';

export const budgetsFeatureKey = 'budgets';

export interface BudgetsState {
  readonly items: ReadonlyArray<Budget>;
  readonly loading: boolean;
  readonly error: string | null;
}

export const initialBudgetsState: BudgetsState = {
  items: [],
  loading: false,
  error: null
};
