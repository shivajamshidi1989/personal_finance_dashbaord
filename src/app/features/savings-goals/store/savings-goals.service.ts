import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { FinanceHttpService } from '../../../core/services/finance-http.service';
import { SavingsGoal } from '../../shared/finance-data';

@Injectable({
  providedIn: 'root'
})
export class SavingsGoalsService {
  private readonly financeHttp = inject(FinanceHttpService);

  getSavingsGoals(): Observable<ReadonlyArray<SavingsGoal>> {
    return this.financeHttp.getSavingsGoals();
  }
}
