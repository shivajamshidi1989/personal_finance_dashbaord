import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { CategoriesActions } from './store/categories.actions';
import { selectCategories } from './store/categories.selectors';

@Component({
  selector: 'app-categories',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './categories.component.html',
  styleUrl: './categories.component.scss'
})
export class CategoriesComponent implements OnInit {
  private readonly store = inject(Store);
  protected readonly categories = this.store.selectSignal(selectCategories);

  ngOnInit(): void {
    this.store.dispatch(CategoriesActions.loadCategories());
  }
}
