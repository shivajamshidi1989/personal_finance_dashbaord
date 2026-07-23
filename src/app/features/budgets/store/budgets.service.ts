import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { FinanceHttpService } from '../../../core/services/finance-http.service';
import { Budget } from '../../shared/finance-data';

@Injectable({
  providedIn: 'root'
})
export class BudgetsService {
  private readonly financeHttp = inject(FinanceHttpService);

  getBudgets(): Observable<ReadonlyArray<Budget>> {
    return this.financeHttp.getBudgets();
  }
}
