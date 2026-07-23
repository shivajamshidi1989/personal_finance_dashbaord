import { AccountsEffects } from '../features/accounts/store/accounts.effects';
import { BudgetsEffects } from '../features/budgets/store/budgets.effects';
import { CategoriesEffects } from '../features/categories/store/categories.effects';
import { DashboardEffects } from '../features/dashboard/store/dashboard.effects';
import { RecurringPaymentsEffects } from '../features/recurring-payments/store/recurring-payments.effects';
import { ReportsEffects } from '../features/reports/store/reports.effects';
import { SavingsGoalsEffects } from '../features/savings-goals/store/savings-goals.effects';
import { SettingsEffects } from '../features/settings/store/settings.effects';
import { TransactionsEffects } from '../features/transactions/store/transactions.effects';

export const appEffects = [
  AccountsEffects,
  BudgetsEffects,
  CategoriesEffects,
  DashboardEffects,
  RecurringPaymentsEffects,
  ReportsEffects,
  SavingsGoalsEffects,
  SettingsEffects,
  TransactionsEffects
];
