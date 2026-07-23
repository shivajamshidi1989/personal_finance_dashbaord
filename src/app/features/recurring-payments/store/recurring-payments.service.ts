import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { FinanceHttpService } from '../../../core/services/finance-http.service';
import { RecurringPayment } from '../../shared/finance-data';

@Injectable({
  providedIn: 'root'
})
export class RecurringPaymentsService {
  private readonly financeHttp = inject(FinanceHttpService);

  getRecurringPayments(): Observable<ReadonlyArray<RecurringPayment>> {
    return this.financeHttp.getRecurringPayments();
  }
}
