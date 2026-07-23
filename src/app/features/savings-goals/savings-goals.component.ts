import { ChangeDetectionStrategy, Component, computed, inject, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { SavingsGoalsActions } from './store/savings-goals.actions';
import { selectSavingsGoals } from './store/savings-goals.selectors';
import { formatCurrency } from '../shared/finance-data';

@Component({
  selector: 'app-savings-goals',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './savings-goals.component.html',
  styleUrl: './savings-goals.component.scss'
})
export class SavingsGoalsComponent implements OnInit {
  private readonly store = inject(Store);
  protected readonly goals = this.store.selectSignal(selectSavingsGoals);

  protected readonly totalSaved = computed(() =>
    this.goals().reduce((sum, goal) => sum + goal.current, 0)
  );

  protected readonly totalTarget = computed(() =>
    this.goals().reduce((sum, goal) => sum + goal.target, 0)
  );

  protected readonly progressPercent = computed(() =>
    Math.round((this.totalSaved() / this.totalTarget()) * 100)
  );

  protected readonly formatCurrency = formatCurrency;

  protected goalPercent(current: number, target: number): number {
    return Math.min(Math.round((current / target) * 100), 100);
  }

  protected monthsLeft(deadline: string): number {
    const msPerMonth = 1000 * 60 * 60 * 24 * 30;
    const diff = new Date(`${deadline}T00:00:00`).getTime() - Date.now();
    return Math.max(Math.round(diff / msPerMonth), 0);
  }

  ngOnInit(): void {
    this.store.dispatch(SavingsGoalsActions.loadSavingsGoals());
  }
}
