import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, of, switchMap } from 'rxjs';
import { TransactionsActions } from './transactions.actions';
import { TransactionsService } from './transactions.service';

@Injectable()
export class TransactionsEffects {
  private readonly actions$ = inject(Actions);
  private readonly service = inject(TransactionsService);

  readonly loadTransactions$ = createEffect(() =>
    this.actions$.pipe(
      ofType(TransactionsActions.loadTransactions),
      switchMap(() =>
        this.service.getTransactions().pipe(
          map((items) => TransactionsActions.loadTransactionsSuccess({ items })),
          catchError((error: unknown) =>
            of(TransactionsActions.loadTransactionsFailure({ error: String(error) }))
          )
        )
      )
    )
  );
}
