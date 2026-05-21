import Dexie, { type Table } from 'dexie';
import type { MediaItem, ModuleItem, ProfileItem, RecordItem, SettingsItem } from '../types';
import { DATABASE_NAME, DATABASE_VERSION, databaseStores } from './schema';

export class LifePixelLogDatabase extends Dexie {
  profiles!: Table<ProfileItem, string>;
  records!: Table<RecordItem, string>;
  modules!: Table<ModuleItem, string>;
  media!: Table<MediaItem, string>;
  settings!: Table<SettingsItem, string>;

  constructor() {
    super(DATABASE_NAME);
    this.version(DATABASE_VERSION).stores(databaseStores);
  }
}

export const db = new LifePixelLogDatabase();

export async function resetDatabaseForTests() {
  await db.delete();
  await db.open();
}
