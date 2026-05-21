import type { ModuleId } from './module';

export type SyncStatus = 'local' | 'pending' | 'synced' | 'conflict';

export interface ExperimentRecordFields {
  purpose: string;
  sampleInfo: string;
  conditions: string;
  steps: string;
  observations: string;
  resultSummary: string;
  todos: string;
  attachmentPlaceholders: string[];
}

export interface ExperimentDailyMetadata {
  kind: 'experimentDaily';
  projectTitle: string;
  experimentDate: string;
  fields: ExperimentRecordFields;
}

export type RecordMetadata = ExperimentDailyMetadata | Record<string, unknown>;

export interface RecordItem {
  id: string;
  userId?: string;
  moduleId: ModuleId;
  recordDate?: string;
  title: string;
  content: string;
  tags: string[];
  mediaIds: string[];
  metadata?: RecordMetadata;
  createdAt: string;
  updatedAt: string;
  deletedAt?: string;
  syncStatus: SyncStatus;
  version: number;
}

export interface CreateRecordInput {
  userId?: string;
  moduleId: ModuleId;
  recordDate?: string;
  title: string;
  content: string;
  tags?: string[];
  mediaIds?: string[];
  metadata?: RecordMetadata;
}

export interface UpdateRecordInput {
  moduleId?: ModuleId;
  recordDate?: string;
  title?: string;
  content?: string;
  tags?: string[];
  mediaIds?: string[];
  metadata?: RecordMetadata;
}

export interface ListRecordOptions {
  includeDeleted?: boolean;
  moduleId?: ModuleId;
  recordDate?: string;
  searchQuery?: string;
}
