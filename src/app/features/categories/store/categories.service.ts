import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { FinanceHttpService } from '../../../core/services/finance-http.service';
import { Category } from '../../shared/finance-data';

@Injectable({
  providedIn: 'root'
})
export class CategoriesService {
  private readonly financeHttp = inject(FinanceHttpService);

  getCategories(): Observable<ReadonlyArray<Category>> {
    return this.financeHttp.getCategories();
  }
}
