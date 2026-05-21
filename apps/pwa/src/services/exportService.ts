import { db } from '../db/db';
import { DATABASE_VERSION } from '../db/schema';
import type { MediaItem, ModuleItem, ProfileItem, RecordItem, SettingsItem } from '../types';

export interface BackupPayload {
  appName: 'LifePixelLog';
  exportedAt: string;
  schemaVersion: number;
  profiles: ProfileItem[];
  modules: ModuleItem[];
  records: RecordItem[];
  media: MediaItem[];
  settings: SettingsItem[];
}

export async function exportData() {
  return {
    appName: 'LifePixelLog',
    exportedAt: new Date().toISOString(),
    schemaVersion: DATABASE_VERSION,
    profiles: await db.profiles.toArray(),
    modules: await db.modules.toArray(),
    records: await db.records.toArray(),
    media: await db.media.toArray(),
    settings: await db.settings.toArray()
  } satisfies BackupPayload;
}

export async function exportDataToJson() {
  return JSON.stringify(await exportData(), null, 2);
}
