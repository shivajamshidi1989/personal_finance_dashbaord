import { UserSetting } from '../../shared/finance-data';

export const settingsFeatureKey = 'settings';

export interface SettingsState {
  readonly items: ReadonlyArray<UserSetting>;
  readonly loading: boolean;
  readonly error: string | null;
}

export const initialSettingsState: SettingsState = {
  items: [],
  loading: false,
  error: null
};
