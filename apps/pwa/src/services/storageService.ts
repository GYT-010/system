export interface LocalRecordStorage {
  get<TValue>(key: string): Promise<TValue | null>;
  set<TValue>(key: string, value: TValue): Promise<void>;
}

export class BrowserLocalStorageService implements LocalRecordStorage {
  async get<TValue>(key: string): Promise<TValue | null> {
    const rawValue = window.localStorage.getItem(key);
    return rawValue ? (JSON.parse(rawValue) as TValue) : null;
  }

  async set<TValue>(key: string, value: TValue): Promise<void> {
    window.localStorage.setItem(key, JSON.stringify(value));
  }
}
