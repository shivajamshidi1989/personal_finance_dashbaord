export type TransactionType = 'income' | 'expense';

export interface Account {
  id: number;
  name: string;
  bank: string;
  type: string;
  balance: number;
  color: string;
  last4: string;
}

export interface Category {
  id: number;
  name: string;
  icon: string;
  color: string;
  count: number;
}

export interface Transaction {
  id: number;
  date: string;
  description: string;
  category: string;
  account: string;
  amount: number;
  type: TransactionType;
}

export interface Budget {
  id: number;
  category: string;
  icon: string;
  color: string;
  budget: number;
  spent: number;
}

export interface RecurringPayment {
  id: number;
  name: string;
  category: string;
  amount: number;
  frequency: string;
  nextDate: string;
  status: 'active' | 'paused';
  icon: string;
}

export interface SavingsGoal {
  id: number;
  name: string;
  icon: string;
  color: string;
  current: number;
  target: number;
  deadline: string;
}

export interface UserSetting {
  id: number;
  darkMode: boolean;
  pushNotifications: boolean;
  twoFactor: boolean;
}

export const accountsData: ReadonlyArray<Account> = [
  { id: 1, name: 'Chase Checking', bank: 'Chase Bank', type: 'Checking', balance: 8420.5, color: '#6366f1', last4: '4521' },
  { id: 2, name: 'Ally Savings', bank: 'Ally Bank', type: 'Savings', balance: 32100, color: '#34d399', last4: '8834' },
  { id: 3, name: 'Fidelity Brokerage', bank: 'Fidelity', type: 'Investment', balance: 78350.25, color: '#f59e0b', last4: '2219' },
  { id: 4, name: 'Chase Sapphire', bank: 'Chase Bank', type: 'Credit Card', balance: -1847.32, color: '#f87171', last4: '7782' },
  { id: 5, name: 'Vanguard 401(k)', bank: 'Vanguard', type: 'Retirement', balance: 45230, color: '#a78bfa', last4: '0091' }
];

export const categoriesData: ReadonlyArray<Category> = [
  { id: 1, name: 'Housing', icon: '🏠', color: '#6366f1', count: 2 },
  { id: 2, name: 'Food & Dining', icon: '🍽️', color: '#f59e0b', count: 24 },
  { id: 3, name: 'Transportation', icon: '🚗', color: '#34d399', count: 8 },
  { id: 4, name: 'Entertainment', icon: '🎬', color: '#f87171', count: 12 },
  { id: 5, name: 'Shopping', icon: '🛍️', color: '#a78bfa', count: 15 },
  { id: 6, name: 'Utilities', icon: '⚡', color: '#38bdf8', count: 5 },
  { id: 7, name: 'Healthcare', icon: '🏥', color: '#fb923c', count: 3 },
  { id: 8, name: 'Income', icon: '💰', color: '#4ade80', count: 4 }
];

export const transactionsData: ReadonlyArray<Transaction> = [
  { id: 1, date: '2026-07-23', description: 'Whole Foods Market', category: 'Food & Dining', account: 'Chase Checking', amount: -87.43, type: 'expense' },
  { id: 2, date: '2026-07-23', description: 'Salary Deposit', category: 'Income', account: 'Chase Checking', amount: 4100, type: 'income' },
  { id: 3, date: '2026-07-22', description: 'Netflix', category: 'Subscriptions', account: 'Chase Sapphire', amount: -15.99, type: 'expense' },
  { id: 4, date: '2026-07-22', description: 'Shell Gas Station', category: 'Transportation', account: 'Chase Sapphire', amount: -52.4, type: 'expense' },
  { id: 5, date: '2026-07-21', description: 'Amazon Prime', category: 'Subscriptions', account: 'Chase Sapphire', amount: -14.99, type: 'expense' },
  { id: 6, date: '2026-07-20', description: 'Target', category: 'Shopping', account: 'Chase Sapphire', amount: -124.56, type: 'expense' },
  { id: 7, date: '2026-07-19', description: 'Freelance Payment', category: 'Income', account: 'Chase Checking', amount: 1500, type: 'income' },
  { id: 8, date: '2026-07-12', description: 'Rent Payment', category: 'Housing', account: 'Chase Checking', amount: -2200, type: 'expense' }
];

export const budgetsData: ReadonlyArray<Budget> = [
  { id: 1, category: 'Food & Dining', icon: '🍽️', color: '#f59e0b', budget: 800, spent: 604 },
  { id: 2, category: 'Housing', icon: '🏠', color: '#6366f1', budget: 2400, spent: 2200 },
  { id: 3, category: 'Transportation', icon: '🚗', color: '#34d399', budget: 250, spent: 144.9 },
  { id: 4, category: 'Entertainment', icon: '🎬', color: '#f87171', budget: 300, spent: 283 },
  { id: 5, category: 'Shopping', icon: '🛍️', color: '#a78bfa', budget: 500, spent: 323.56 }
];

export const recurringPaymentsData: ReadonlyArray<RecurringPayment> = [
  { id: 1, name: 'Rent', category: 'Housing', amount: 2200, frequency: 'Monthly', nextDate: '2026-08-01', status: 'active', icon: '🏠' },
  { id: 2, name: 'Netflix', category: 'Subscriptions', amount: 15.99, frequency: 'Monthly', nextDate: '2026-07-28', status: 'active', icon: '📺' },
  { id: 3, name: 'Spotify', category: 'Subscriptions', amount: 9.99, frequency: 'Monthly', nextDate: '2026-07-26', status: 'active', icon: '🎵' },
  { id: 4, name: 'Adobe Creative Cloud', category: 'Subscriptions', amount: 54.99, frequency: 'Monthly', nextDate: '2026-08-15', status: 'paused', icon: '🎨' }
];

export const savingsGoalsData: ReadonlyArray<SavingsGoal> = [
  { id: 1, name: 'Emergency Fund', icon: '🛡️', color: '#34d399', current: 8420, target: 15000, deadline: '2026-12-31' },
  { id: 2, name: 'Japan Vacation', icon: '✈️', color: '#38bdf8', current: 2100, target: 5000, deadline: '2027-03-01' },
  { id: 3, name: 'Home Down Payment', icon: '🏡', color: '#a78bfa', current: 42000, target: 80000, deadline: '2028-06-01' }
];

export const userSettingsData: ReadonlyArray<UserSetting> = [
  {
    id: 1,
    darkMode: true,
    pushNotifications: true,
    twoFactor: false
  }
];

export function formatCurrency(value: number, digits = 2): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: digits,
    maximumFractionDigits: digits
  }).format(value);
}

export function formatDate(value: string): string {
  return new Date(`${value}T00:00:00`).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric'
  });
}
