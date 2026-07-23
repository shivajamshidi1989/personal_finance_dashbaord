import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, of, switchMap } from 'rxjs';
import { AccountsActions } from './accounts.actions';
import { AccountsService } from './accounts.service';

@Injectable()
export class AccountsEffects {
  private readonly actions$ = inject(Actions);
  private readonly service = inject(AccountsService);

  readonly loadAccounts$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AccountsActions.loadAccounts),
      switchMap(() =>
        this.service.getAccounts().pipe(
          map((items) => AccountsActions.loadAccountsSuccess({ items })),
          catchError((error: unknown) =>
            of(AccountsActions.loadAccountsFailure({ error: String(error) }))
          )
        )
      )
    )
  );
}
