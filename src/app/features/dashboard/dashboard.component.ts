import { ChangeDetectionStrategy, Component, computed, inject, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { DashboardActions } from './store/dashboard.actions';
import { selectDashboardData } from './store/dashboard.selectors';
import { formatCurrency, formatDate } from '../shared/finance-data';

@Component({
  selector: 'app-dashboard',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {
  private readonly store = inject(Store);
  protected readonly data = this.store.selectSignal(selectDashboardData);
  protected readonly accounts = computed(() => this.data()?.accounts ?? []);
  protected readonly transactions = computed(() => this.data()?.transactions ?? []);

  protected readonly netWorth = computed(() =>
    this.accounts().reduce((sum, account) => sum + account.balance, 0)
  );

  protected readonly totalIncome = computed(() =>
    this.transactions()
      .filter((tx) => tx.type === 'income')
      .reduce((sum, tx) => sum + tx.amount, 0)
  );

  protected readonly totalExpenses = computed(() =>
    Math.abs(
      this.transactions()
        .filter((tx) => tx.type === 'expense')
        .reduce((sum, tx) => sum + tx.amount, 0)
    )
  );

  protected readonly recentTransactions = computed(() => this.transactions().slice(0, 5));

  protected readonly formatCurrency = formatCurrency;
  protected readonly formatDate = formatDate;

  ngOnInit(): void {
    this.store.dispatch(DashboardActions.loadDashboard());
  }
}
