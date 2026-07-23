import { ChangeDetectionStrategy, Component, computed, inject, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { BudgetsActions } from './store/budgets.actions';
import { selectBudgets } from './store/budgets.selectors';
import { Budget, formatCurrency } from '../shared/finance-data';

@Component({
  selector: 'app-budgets',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './budgets.component.html',
  styleUrl: './budgets.component.scss'
})
export class BudgetsComponent implements OnInit {
  private readonly store = inject(Store);
  protected readonly budgets = this.store.selectSignal(selectBudgets);

  protected readonly totalBudget = computed(() =>
    this.budgets().reduce((sum, budget) => sum + budget.budget, 0)
  );

  protected readonly totalSpent = computed(() =>
    this.budgets().reduce((sum, budget) => sum + budget.spent, 0)
  );

  protected readonly formatCurrency = formatCurrency;

  protected progressPercent(budget: Budget): number {
    return Math.min(Math.round((budget.spent / budget.budget) * 100), 100);
  }

  ngOnInit(): void {
    this.store.dispatch(BudgetsActions.loadBudgets());
  }
}
