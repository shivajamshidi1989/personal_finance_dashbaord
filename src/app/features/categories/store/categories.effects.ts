import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, of, switchMap } from 'rxjs';
import { CategoriesActions } from './categories.actions';
import { CategoriesService } from './categories.service';

@Injectable()
export class CategoriesEffects {
  private readonly actions$ = inject(Actions);
  private readonly service = inject(CategoriesService);

  readonly loadCategories$ = createEffect(() =>
    this.actions$.pipe(
      ofType(CategoriesActions.loadCategories),
      switchMap(() =>
        this.service.getCategories().pipe(
          map((items) => CategoriesActions.loadCategoriesSuccess({ items })),
          catchError((error: unknown) =>
            of(CategoriesActions.loadCategoriesFailure({ error: String(error) }))
          )
        )
      )
    )
  );
}
