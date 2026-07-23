import { SavingsGoal } from '../../shared/finance-data';

export const savingsGoalsFeatureKey = 'savingsGoals';

export interface SavingsGoalsState {
  readonly items: ReadonlyArray<SavingsGoal>;
  readonly loading: boolean;
  readonly error: string | null;
}

export const initialSavingsGoalsState: SavingsGoalsState = {
  items: [],
  loading: false,
  error: null
};
