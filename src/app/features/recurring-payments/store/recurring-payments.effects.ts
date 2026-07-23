import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, of, switchMap } from 'rxjs';
import { RecurringPaymentsActions } from './recurring-payments.actions';
import { RecurringPaymentsService } from './recurring-payments.service';

@Injectable()
export class RecurringPaymentsEffects {
  private readonly actions$ = inject(Actions);
  private readonly service = inject(RecurringPaymentsService);

  readonly loadRecurringPayments$ = createEffect(() =>
    this.actions$.pipe(
      ofType(RecurringPaymentsActions.loadRecurringPayments),
      switchMap(() =>
        this.service.getRecurringPayments().pipe(
          map((items) => RecurringPaymentsActions.loadRecurringPaymentsSuccess({ items })),
          catchError((error: unknown) =>
            of(RecurringPaymentsActions.loadRecurringPaymentsFailure({ error: String(error) }))
          )
        )
      )
    )
  );
}
