import type { SettingsItem } from '../../types';
import { nowIso } from '../../utils/date';
import { db } from '../db';

export async function getSetting<TValue>(key: string) {
  const setting = await db.settings.get(key);
  return setting?.value as TValue | undefined;
}

export async function setSetting<TValue>(key: string, value: TValue) {
  const setting: SettingsItem<TValue> = {
    key,
    value,
    updatedAt: nowIso()
  };

  await db.settings.put(setting);
  return setting;
}

export async function listSettings() {
  return db.settings.toArray();
}
