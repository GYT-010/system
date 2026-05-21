export interface SettingsItem<TValue = unknown> {
  key: string;
  value: TValue;
  updatedAt: string;
}
