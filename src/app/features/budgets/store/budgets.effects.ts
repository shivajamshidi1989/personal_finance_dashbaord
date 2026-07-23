import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, of, switchMap } from 'rxjs';
import { BudgetsActions } from './budgets.actions';
import { BudgetsService } from './budgets.service';

@Injectable()
export class BudgetsEffects {
  private readonly actions$ = inject(Actions);
  private readonly service = inject(BudgetsService);

  readonly loadBudgets$ = createEffect(() =>
    this.actions$.pipe(
      ofType(BudgetsActions.loadBudgets),
      switchMap(() =>
        this.service.getBudgets().pipe(
          map((items) => BudgetsActions.loadBudgetsSuccess({ items })),
          catchError((error: unknown) =>
            of(BudgetsActions.loadBudgetsFailure({ error: String(error) }))
          )
        )
      )
    )
  );
}
