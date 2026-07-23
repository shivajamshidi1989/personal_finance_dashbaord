import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { ReportsData } from './reports.model';

export const ReportsActions = createActionGroup({
  source: 'Reports',
  events: {
    'Load Reports': emptyProps(),
    'Load Reports Success': props<{ data: ReportsData }>(),
    'Load Reports Failure': props<{ error: string }>()
  }
});
