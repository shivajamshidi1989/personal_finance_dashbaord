import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, of, switchMap } from 'rxjs';
import { DashboardActions } from './dashboard.actions';
import { DashboardService } from './dashboard.service';

@Injectable()
export class DashboardEffects {
  private readonly actions$ = inject(Actions);
  private readonly service = inject(DashboardService);

  readonly loadDashboard$ = createEffect(() =>
    this.actions$.pipe(
      ofType(DashboardActions.loadDashboard),
      switchMap(() =>
        this.service.getDashboardData().pipe(
          map((data) => DashboardActions.loadDashboardSuccess({ data })),
          catchError((error: unknown) =>
            of(DashboardActions.loadDashboardFailure({ error: String(error) }))
          )
        )
      )
    )
  );
}
