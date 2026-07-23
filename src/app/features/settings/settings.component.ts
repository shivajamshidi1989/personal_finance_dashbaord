import { ChangeDetectionStrategy, Component, computed, inject, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { SettingsActions } from './store/settings.actions';
import { selectSettings } from './store/settings.selectors';

@Component({
  selector: 'app-settings',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './settings.component.html',
  styleUrl: './settings.component.scss'
})
export class SettingsComponent implements OnInit {
  private readonly store = inject(Store);
  protected readonly settings = this.store.selectSignal(selectSettings);
  protected readonly userSetting = computed(() => this.settings()[0] ?? null);
  protected readonly darkMode = computed(() => this.userSetting()?.darkMode ?? false);
  protected readonly pushNotifications = computed(
    () => this.userSetting()?.pushNotifications ?? false
  );
  protected readonly twoFactor = computed(() => this.userSetting()?.twoFactor ?? false);

  ngOnInit(): void {
    this.store.dispatch(SettingsActions.loadSettings());
  }
}
