import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { UserSetting } from '../../shared/finance-data';

export const SettingsActions = createActionGroup({
  source: 'Settings',
  events: {
    'Load Settings': emptyProps(),
    'Load Settings Success': props<{ items: ReadonlyArray<UserSetting> }>(),
    'Load Settings Failure': props<{ error: string }>()
  }
});
