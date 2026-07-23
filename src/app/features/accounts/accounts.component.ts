import { ChangeDetectionStrategy, Component, computed, inject, OnInit, signal } from '@angular/core';
import { Store } from '@ngrx/store';
import { AccountsActions } from './store/accounts.actions';
import { selectAccounts } from './store/accounts.selectors';
import { formatCurrency } from '../shared/finance-data';

@Component({
  selector: 'app-accounts',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './accounts.component.html',
  styleUrl: './accounts.component.scss'
})
export class AccountsComponent implements OnInit {
  private readonly store = inject(Store);
  protected readonly accounts = this.store.selectSignal(selectAccounts);
  protected readonly hideBalances = signal(false);

  protected readonly totalAssets = computed(() =>
    this.accounts()
      .filter((account) => account.balance > 0)
      .reduce((sum, account) => sum + account.balance, 0)
  );

  protected readonly totalDebt = computed(() =>
    Math.abs(
      this.accounts()
        .filter((account) => account.balance < 0)
        .reduce((sum, account) => sum + account.balance, 0)
    )
  );

  protected readonly netWorth = computed(() => this.totalAssets() - this.totalDebt());

  protected toggleBalances(): void {
    this.hideBalances.update((value) => !value);
  }

  protected masked(value: number): string {
    return this.hideBalances() ? '••••••' : formatCurrency(value);
  }

  ngOnInit(): void {
    this.store.dispatch(AccountsActions.loadAccounts());
  }
}
