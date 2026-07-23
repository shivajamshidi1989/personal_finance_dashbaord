import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, of, switchMap } from 'rxjs';
import { ReportsActions } from './reports.actions';
import { ReportsService } from './reports.service';

@Injectable()
export class ReportsEffects {
  private readonly actions$ = inject(Actions);
  private readonly service = inject(ReportsService);

  readonly loadReports$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ReportsActions.loadReports),
      switchMap(() =>
        this.service.getReportsData().pipe(
          map((data) => ReportsActions.loadReportsSuccess({ data })),
          catchError((error: unknown) =>
            of(ReportsActions.loadReportsFailure({ error: String(error) }))
          )
        )
      )
    )
  );
}
