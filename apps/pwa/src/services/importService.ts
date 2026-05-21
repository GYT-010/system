import { db } from '../db/db';
import type { MediaItem, ModuleItem, ProfileItem, RecordItem, SettingsItem } from '../types';
import type { BackupPayload } from './exportService';

function parseBackupPayload(json: string): BackupPayload {
  const payload = JSON.parse(json) as Partial<BackupPayload>;

  if (
    payload.appName !== 'LifePixelLog' ||
    !Array.isArray(payload.modules) ||
    !Array.isArray(payload.records) ||
    !Array.isArray(payload.settings)
  ) {
    throw new Error('Invalid LifePixelLog backup payload.');
  }

  return {
    appName: 'LifePixelLog',
    exportedAt: payload.exportedAt ?? new Date().toISOString(),
    schemaVersion: payload.schemaVersion ?? 1,
    profiles: (payload.profiles ?? []) as ProfileItem[],
    modules: payload.modules as ModuleItem[],
    records: payload.records as RecordItem[],
    media: (payload.media ?? []) as MediaItem[],
    settings: payload.settings as SettingsItem[]
  };
}

export async function importDataFromJson(json: string) {
  const payload = parseBackupPayload(json);

  await db.transaction('rw', [db.profiles, db.modules, db.records, db.media, db.settings], async () => {
    await db.profiles.bulkPut(payload.profiles);
    await db.modules.bulkPut(payload.modules);
    await db.records.bulkPut(payload.records);
    await db.media.bulkPut(payload.media);
    await db.settings.bulkPut(payload.settings);
  });

  return payload;
}
