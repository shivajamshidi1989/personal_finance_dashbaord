import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./features/dashboard/dashboard.component').then((m) => m.DashboardComponent)
  },
  {
    path: 'accounts',
    loadComponent: () =>
      import('./features/accounts/accounts.component').then((m) => m.AccountsComponent)
  },
  {
    path: 'transactions',
    loadComponent: () =>
      import('./features/transactions/transactions.component').then((m) => m.TransactionsComponent)
  },
  {
    path: 'budgets',
    loadComponent: () =>
      import('./features/budgets/budgets.component').then((m) => m.BudgetsComponent)
  },
  {
    path: 'categories',
    loadComponent: () =>
      import('./features/categories/categories.component').then((m) => m.CategoriesComponent)
  },
  {
    path: 'recurring-payments',
    loadComponent: () =>
      import('./features/recurring-payments/recurring-payments.component').then(
        (m) => m.RecurringPaymentsComponent
      )
  },
  {
    path: 'reports',
    loadComponent: () =>
      import('./features/reports/reports.component').then((m) => m.ReportsComponent)
  },
  {
    path: 'savings-goals',
    loadComponent: () =>
      import('./features/savings-goals/savings-goals.component').then((m) => m.SavingsGoalsComponent)
  },
  {
    path: 'settings',
    loadComponent: () =>
      import('./features/settings/settings.component').then((m) => m.SettingsComponent)
  },
  {
    path: '**',
    redirectTo: 'dashboard'
  }
];
