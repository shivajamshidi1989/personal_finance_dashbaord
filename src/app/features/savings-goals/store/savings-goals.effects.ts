import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, of, switchMap } from 'rxjs';
import { SavingsGoalsActions } from './savings-goals.actions';
import { SavingsGoalsService } from './savings-goals.service';

@Injectable()
export class SavingsGoalsEffects {
  private readonly actions$ = inject(Actions);
  private readonly service = inject(SavingsGoalsService);

  readonly loadSavingsGoals$ = createEffect(() =>
    this.actions$.pipe(
      ofType(SavingsGoalsActions.loadSavingsGoals),
      switchMap(() =>
        this.service.getSavingsGoals().pipe(
          map((items) => SavingsGoalsActions.loadSavingsGoalsSuccess({ items })),
          catchError((error: unknown) =>
            of(SavingsGoalsActions.loadSavingsGoalsFailure({ error: String(error) }))
          )
        )
      )
    )
  );
}
