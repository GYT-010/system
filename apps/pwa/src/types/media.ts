import type { ModuleId } from './module';
import type { SyncStatus } from './record';

export interface MediaItem {
  id: string;
  userId?: string;
  moduleId: ModuleId;
  recordId?: string;
  localUrl?: string;
  fileName?: string;
  mimeType?: string;
  createdAt: string;
  updatedAt: string;
  deletedAt?: string;
  syncStatus: SyncStatus;
  version: number;
}
