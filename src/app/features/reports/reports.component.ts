import { ChangeDetectionStrategy, Component, computed, inject, OnInit, signal } from '@angular/core';
import { Store } from '@ngrx/store';
import { ReportsActions } from './store/reports.actions';
import { selectReportsData } from './store/reports.selectors';
import { formatCurrency } from '../shared/finance-data';

type ReportTab = 'overview' | 'cashflow' | 'spending';

@Component({
  selector: 'app-reports',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './reports.component.html',
  styleUrl: './reports.component.scss'
})
export class ReportsComponent implements OnInit {
  private readonly store = inject(Store);
  protected readonly tabs: ReadonlyArray<{ id: ReportTab; label: string }> = [
    { id: 'overview', label: 'Overview' },
    { id: 'cashflow', label: 'Cash Flow' },
    { id: 'spending', label: 'Spending' }
  ];

  protected readonly tab = signal<ReportTab>('overview');
  protected readonly data = this.store.selectSignal(selectReportsData);
  protected readonly transactions = computed(() => this.data()?.transactions ?? []);
  protected readonly budgets = computed(() => this.data()?.budgets ?? []);

  protected readonly income = computed(() =>
    this.transactions()
      .filter((tx) => tx.type === 'income')
      .reduce((sum, tx) => sum + tx.amount, 0)
  );

  protected readonly expenses = computed(() =>
    Math.abs(
      this.transactions()
        .filter((tx) => tx.type === 'expense')
        .reduce((sum, tx) => sum + tx.amount, 0)
    )
  );

  protected readonly savingsRate = computed(() => {
    const income = this.income();
    if (income <= 0) {
      return 0;
    }
    return Math.round(((income - this.expenses()) / income) * 100);
  });

  protected readonly formatCurrency = formatCurrency;

  protected setTab(nextTab: ReportTab): void {
    this.tab.set(nextTab);
  }

  ngOnInit(): void {
    this.store.dispatch(ReportsActions.loadReports());
  }
}
