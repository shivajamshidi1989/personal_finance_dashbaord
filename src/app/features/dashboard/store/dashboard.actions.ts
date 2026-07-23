import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { DashboardData } from './dashboard.model';

export const DashboardActions = createActionGroup({
  source: 'Dashboard',
  events: {
    'Load Dashboard': emptyProps(),
    'Load Dashboard Success': props<{ data: DashboardData }>(),
    'Load Dashboard Failure': props<{ error: string }>()
  }
});
