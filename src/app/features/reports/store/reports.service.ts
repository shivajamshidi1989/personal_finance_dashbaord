import { inject, Injectable } from '@angular/core';
import { forkJoin, Observable } from 'rxjs';
import { FinanceHttpService } from '../../../core/services/finance-http.service';
import { ReportsData } from './reports.model';

@Injectable({
  providedIn: 'root'
})
export class ReportsService {
  private readonly financeHttp = inject(FinanceHttpService);

  getReportsData(): Observable<ReportsData> {
    return forkJoin({
      budgets: this.financeHttp.getBudgets(),
      transactions: this.financeHttp.getTransactions()
    });
  }
}
