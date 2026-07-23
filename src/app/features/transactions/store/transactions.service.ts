import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { FinanceHttpService } from '../../../core/services/finance-http.service';
import { Transaction } from '../../shared/finance-data';

@Injectable({
  providedIn: 'root'
})
export class TransactionsService {
  private readonly financeHttp = inject(FinanceHttpService);

  getTransactions(): Observable<ReadonlyArray<Transaction>> {
    return this.financeHttp.getTransactions();
  }
}
