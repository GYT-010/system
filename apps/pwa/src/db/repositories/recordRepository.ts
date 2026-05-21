import type { CreateRecordInput, ListRecordOptions, RecordItem, UpdateRecordInput } from '../../types';
import { nowIso } from '../../utils/date';
import { createId } from '../../utils/id';
import { db } from '../db';

function normalizeTags(tags: string[] = []) {
  return tags.map((tag) => tag.trim()).filter(Boolean);
}

function matchesSearch(record: RecordItem, searchQuery?: string) {
  const query = searchQuery?.trim().toLowerCase();

  if (!query) {
    return true;
  }

  return [record.title, record.content, record.tags.join(' ')]
    .join(' ')
    .toLowerCase()
    .includes(query);
}

export async function createRecord(input: CreateRecordInput) {
  const timestamp = nowIso();
  const record: RecordItem = {
    id: createId('record'),
    userId: input.userId,
    moduleId: input.moduleId,
    recordDate: input.recordDate,
    title: input.title.trim(),
    content: input.content.trim(),
    tags: normalizeTags(input.tags),
    mediaIds: input.mediaIds ?? [],
    metadata: input.metadata,
    createdAt: timestamp,
    updatedAt: timestamp,
    syncStatus: 'local',
    version: 1
  };

  await db.records.add(record);
  return record;
}

export async function listRecords(options: ListRecordOptions = {}) {
  const records = await db.records.orderBy('updatedAt').reverse().toArray();

  return records.filter((record) => {
    if (!options.includeDeleted && record.deletedAt) {
      return false;
    }

    if (options.moduleId && record.moduleId !== options.moduleId) {
      return false;
    }

    if (options.recordDate && record.recordDate !== options.recordDate) {
      return false;
    }

    return matchesSearch(record, options.searchQuery);
  });
}

export async function getRecord(recordId: string) {
  return db.records.get(recordId);
}

export async function updateRecord(recordId: string, input: UpdateRecordInput) {
  const existingRecord = await db.records.get(recordId);

  if (!existingRecord) {
    throw new Error(`Record not found: ${recordId}`);
  }

  const updatedRecord: RecordItem = {
    ...existingRecord,
    ...input,
    title: input.title?.trim() ?? existingRecord.title,
    content: input.content?.trim() ?? existingRecord.content,
    tags: input.tags ? normalizeTags(input.tags) : existingRecord.tags,
    mediaIds: input.mediaIds ?? existingRecord.mediaIds,
    updatedAt: nowIso(),
    syncStatus: 'local',
    version: existingRecord.version + 1
  };

  await db.records.put(updatedRecord);
  return updatedRecord;
}

export async function softDeleteRecord(recordId: string) {
  const existingRecord = await db.records.get(recordId);

  if (!existingRecord) {
    throw new Error(`Record not found: ${recordId}`);
  }

  const timestamp = nowIso();
  const deletedRecord: RecordItem = {
    ...existingRecord,
    deletedAt: timestamp,
    updatedAt: timestamp,
    syncStatus: 'local',
    version: existingRecord.version + 1
  };

  await db.records.put(deletedRecord);
  return deletedRecord;
}
