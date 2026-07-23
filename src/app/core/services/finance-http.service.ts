import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import {
  Account,
  Budget,
  Category,
  RecurringPayment,
  SavingsGoal,
  Transaction,
  UserSetting
} from '../../features/shared/finance-data';

export interface FinanceApiSnapshot {
  readonly accounts: ReadonlyArray<Account>;
  readonly categories: ReadonlyArray<Category>;
  readonly transactions: ReadonlyArray<Transaction>;
  readonly budgets: ReadonlyArray<Budget>;
  readonly recurringPayments: ReadonlyArray<RecurringPayment>;
  readonly savingsGoals: ReadonlyArray<SavingsGoal>;
}

@Injectable({
  providedIn: 'root'
})
export class FinanceHttpService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'http://localhost:3200';

  getAccounts(): Observable<ReadonlyArray<Account>> {
    return this.http.get<ReadonlyArray<Account>>(`${this.baseUrl}/accounts`);
  }

  getCategories(): Observable<ReadonlyArray<Category>> {
    return this.http.get<ReadonlyArray<Category>>(`${this.baseUrl}/categories`);
  }

  getTransactions(): Observable<ReadonlyArray<Transaction>> {
    return this.http.get<ReadonlyArray<Transaction>>(`${this.baseUrl}/transactions`);
  }

  getBudgets(): Observable<ReadonlyArray<Budget>> {
    return this.http.get<ReadonlyArray<Budget>>(`${this.baseUrl}/budgets`);
  }

  getRecurringPayments(): Observable<ReadonlyArray<RecurringPayment>> {
    return this.http.get<ReadonlyArray<RecurringPayment>>(`${this.baseUrl}/recurringPayments`);
  }

  getSavingsGoals(): Observable<ReadonlyArray<SavingsGoal>> {
    return this.http.get<ReadonlyArray<SavingsGoal>>(`${this.baseUrl}/savingsGoals`);
  }

  getSettings(): Observable<ReadonlyArray<UserSetting>> {
    return this.http.get<ReadonlyArray<UserSetting>>(`${this.baseUrl}/settings`);
  }
}
