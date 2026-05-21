import type { ModuleId } from './module';

export type SyncStatus = 'local' | 'pending' | 'synced' | 'conflict';

export interface RecordItem {
  id: string;
  userId?: string;
  moduleId: ModuleId;
  title: string;
  content: string;
  tags: string[];
  mediaIds: string[];
  createdAt: string;
  updatedAt: string;
  deletedAt?: string;
  syncStatus: SyncStatus;
  version: number;
}

export interface CreateRecordInput {
  userId?: string;
  moduleId: ModuleId;
  title: string;
  content: string;
  tags?: string[];
  mediaIds?: string[];
}

export interface UpdateRecordInput {
  moduleId?: ModuleId;
  title?: string;
  content?: string;
  tags?: string[];
  mediaIds?: string[];
}

export interface ListRecordOptions {
  includeDeleted?: boolean;
  moduleId?: ModuleId;
  searchQuery?: string;
}
