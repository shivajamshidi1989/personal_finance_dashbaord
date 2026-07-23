import { ActionReducerMap } from '@ngrx/store';
import {
  accountsFeatureKey,
  AccountsState
} from '../features/accounts/store/accounts.model';
import { accountsReducer } from '../features/accounts/store/accounts.reducer';
import { budgetsFeatureKey, BudgetsState } from '../features/budgets/store/budgets.model';
import { budgetsReducer } from '../features/budgets/store/budgets.reducer';
import {
  categoriesFeatureKey,
  CategoriesState
} from '../features/categories/store/categories.model';
import { categoriesReducer } from '../features/categories/store/categories.reducer';
import {
  dashboardFeatureKey,
  DashboardState
} from '../features/dashboard/store/dashboard.model';
import { dashboardReducer } from '../features/dashboard/store/dashboard.reducer';
import { reportsFeatureKey, ReportsState } from '../features/reports/store/reports.model';
import { reportsReducer } from '../features/reports/store/reports.reducer';
import {
  recurringPaymentsFeatureKey,
  RecurringPaymentsState
} from '../features/recurring-payments/store/recurring-payments.model';
import { recurringPaymentsReducer } from '../features/recurring-payments/store/recurring-payments.reducer';
import {
  savingsGoalsFeatureKey,
  SavingsGoalsState
} from '../features/savings-goals/store/savings-goals.model';
import { savingsGoalsReducer } from '../features/savings-goals/store/savings-goals.reducer';
import { settingsFeatureKey, SettingsState } from '../features/settings/store/settings.model';
import { settingsReducer } from '../features/settings/store/settings.reducer';
import {
  transactionsFeatureKey,
  TransactionsState
} from '../features/transactions/store/transactions.model';
import { transactionsReducer } from '../features/transactions/store/transactions.reducer';

export interface AppState {
  readonly [accountsFeatureKey]: AccountsState;
  readonly [budgetsFeatureKey]: BudgetsState;
  readonly [categoriesFeatureKey]: CategoriesState;
  readonly [dashboardFeatureKey]: DashboardState;
  readonly [reportsFeatureKey]: ReportsState;
  readonly [recurringPaymentsFeatureKey]: RecurringPaymentsState;
  readonly [savingsGoalsFeatureKey]: SavingsGoalsState;
  readonly [settingsFeatureKey]: SettingsState;
  readonly [transactionsFeatureKey]: TransactionsState;
}

export const appReducers: ActionReducerMap<AppState> = {
  [accountsFeatureKey]: accountsReducer,
  [budgetsFeatureKey]: budgetsReducer,
  [categoriesFeatureKey]: categoriesReducer,
  [dashboardFeatureKey]: dashboardReducer,
  [reportsFeatureKey]: reportsReducer,
  [recurringPaymentsFeatureKey]: recurringPaymentsReducer,
  [savingsGoalsFeatureKey]: savingsGoalsReducer,
  [settingsFeatureKey]: settingsReducer,
  [transactionsFeatureKey]: transactionsReducer
};
