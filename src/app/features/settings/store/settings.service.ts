import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { FinanceHttpService } from '../../../core/services/finance-http.service';
import { UserSetting } from '../../shared/finance-data';

@Injectable({
  providedIn: 'root'
})
export class SettingsService {
  private readonly financeHttp = inject(FinanceHttpService);

  getSettings(): Observable<ReadonlyArray<UserSetting>> {
    return this.financeHttp.getSettings();
  }
}
