import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { FinanceHttpService } from '../../../core/services/finance-http.service';
import { Account } from '../../shared/finance-data';

@Injectable({
  providedIn: 'root'
})
export class AccountsService {
  private readonly financeHttp = inject(FinanceHttpService);

  getAccounts(): Observable<ReadonlyArray<Account>> {
    return this.financeHttp.getAccounts();
  }
}
