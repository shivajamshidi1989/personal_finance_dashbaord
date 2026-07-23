import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, of, switchMap } from 'rxjs';
import { SettingsActions } from './settings.actions';
import { SettingsService } from './settings.service';

@Injectable()
export class SettingsEffects {
  private readonly actions$ = inject(Actions);
  private readonly service = inject(SettingsService);

  readonly loadSettings$ = createEffect(() =>
    this.actions$.pipe(
      ofType(SettingsActions.loadSettings),
      switchMap(() =>
        this.service.getSettings().pipe(
          map((items) => SettingsActions.loadSettingsSuccess({ items })),
          catchError((error: unknown) =>
            of(SettingsActions.loadSettingsFailure({ error: String(error) }))
          )
        )
      )
    )
  );
}
