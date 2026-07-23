import { inject, Injectable } from '@angular/core';
import { forkJoin, Observable } from 'rxjs';
import { FinanceHttpService } from '../../../core/services/finance-http.service';
import { DashboardData } from './dashboard.model';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  private readonly financeHttp = inject(FinanceHttpService);

  getDashboardData(): Observable<DashboardData> {
    return forkJoin({
      accounts: this.financeHttp.getAccounts(),
      transactions: this.financeHttp.getTransactions()
    });
  }
}
