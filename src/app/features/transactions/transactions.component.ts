import { ChangeDetectionStrategy, Component, computed, inject, OnInit, signal } from '@angular/core';
import { Store } from '@ngrx/store';
import { TransactionsActions } from './store/transactions.actions';
import { selectTransactions } from './store/transactions.selectors';
import { formatCurrency, formatDate, TransactionType } from '../shared/finance-data';

@Component({
  selector: 'app-transactions',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './transactions.component.html',
  styleUrl: './transactions.component.scss'
})
export class TransactionsComponent implements OnInit {
  private readonly store = inject(Store);
  protected readonly transactions = this.store.selectSignal(selectTransactions);
  protected readonly search = signal('');
  protected readonly filter = signal<'all' | TransactionType>('all');

  protected readonly filteredTransactions = computed(() => {
    const query = this.search().trim().toLowerCase();
    const typeFilter = this.filter();
    return this.transactions().filter((tx) => {
      const matchesQuery =
        tx.description.toLowerCase().includes(query) || tx.category.toLowerCase().includes(query);
      const matchesType = typeFilter === 'all' || tx.type === typeFilter;
      return matchesQuery && matchesType;
    });
  });

  protected readonly formatCurrency = formatCurrency;
  protected readonly formatDate = formatDate;

  protected updateSearch(event: Event): void {
    this.search.set((event.target as HTMLInputElement).value);
  }

  protected updateFilter(event: Event): void {
    const value = (event.target as HTMLSelectElement).value as 'all' | TransactionType;
    this.filter.set(value);
  }

  ngOnInit(): void {
    this.store.dispatch(TransactionsActions.loadTransactions());
  }
}
