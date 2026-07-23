import { ChangeDetectionStrategy, Component, computed, inject, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { RecurringPaymentsActions } from './store/recurring-payments.actions';
import { selectRecurringPayments } from './store/recurring-payments.selectors';
import { formatCurrency, formatDate } from '../shared/finance-data';

@Component({
  selector: 'app-recurring-payments',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './recurring-payments.component.html',
  styleUrl: './recurring-payments.component.scss'
})
export class RecurringPaymentsComponent implements OnInit {
  private readonly store = inject(Store);
  protected readonly payments = this.store.selectSignal(selectRecurringPayments);
  protected readonly monthlyTotal = computed(() =>
    this.payments()
      .filter((payment) => payment.status === 'active')
      .reduce((sum, payment) => sum + payment.amount, 0)
  );

  protected readonly formatCurrency = formatCurrency;
  protected readonly formatDate = formatDate;

  ngOnInit(): void {
    this.store.dispatch(RecurringPaymentsActions.loadRecurringPayments());
  }
}
