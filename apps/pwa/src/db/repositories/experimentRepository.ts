import type { ExperimentDailyMetadata, ExperimentRecordFields, RecordItem } from '../../types';
import { createRecord, listRecords, updateRecord } from './recordRepository';

export const DEFAULT_EXPERIMENT_PROJECT_TITLE = '默认实验项目';

export function createEmptyExperimentFields(): ExperimentRecordFields {
  return {
    purpose: '',
    sampleInfo: '',
    conditions: '',
    steps: '',
    observations: '',
    resultSummary: '',
    todos: '',
    attachmentPlaceholders: []
  };
}

function normalizeProjectTitle(projectTitle: string) {
  return projectTitle.trim() || DEFAULT_EXPERIMENT_PROJECT_TITLE;
}

function normalizeFields(fields: ExperimentRecordFields): ExperimentRecordFields {
  return {
    purpose: fields.purpose.trim(),
    sampleInfo: fields.sampleInfo.trim(),
    conditions: fields.conditions.trim(),
    steps: fields.steps.trim(),
    observations: fields.observations.trim(),
    resultSummary: fields.resultSummary.trim(),
    todos: fields.todos.trim(),
    attachmentPlaceholders: fields.attachmentPlaceholders.map((item) => item.trim()).filter(Boolean)
  };
}

export function isExperimentDailyMetadata(metadata: RecordItem['metadata']): metadata is ExperimentDailyMetadata {
  return Boolean(metadata && typeof metadata === 'object' && 'kind' in metadata && metadata.kind === 'experimentDaily');
}

export function getExperimentFields(record?: RecordItem): ExperimentRecordFields {
  if (isExperimentDailyMetadata(record?.metadata)) {
    return {
      ...createEmptyExperimentFields(),
      ...record.metadata.fields,
      attachmentPlaceholders: record.metadata.fields.attachmentPlaceholders ?? []
    };
  }

  return createEmptyExperimentFields();
}

export function buildExperimentRecordTitle(projectTitle: string, experimentDate: string) {
  return `${normalizeProjectTitle(projectTitle)} · ${experimentDate}`;
}

function buildExperimentContent(projectTitle: string, experimentDate: string, fields: ExperimentRecordFields) {
  const lines = [
    ['实验项目', normalizeProjectTitle(projectTitle)],
    ['实验日期', experimentDate],
    ['实验目的', fields.purpose],
    ['样品信息', fields.sampleInfo],
    ['实验条件', fields.conditions],
    ['实验步骤', fields.steps],
    ['现象记录', fields.observations],
    ['结果总结', fields.resultSummary],
    ['待办事项', fields.todos]
  ]
    .filter(([, value]) => value)
    .map(([label, value]) => `${label}: ${value}`);

  return lines.join('\n');
}

export async function getOrCreateExperimentDailyRecord(input: {
  experimentDate: string;
  projectTitle: string;
  userId?: string;
}) {
  const projectTitle = normalizeProjectTitle(input.projectTitle);
  const existingRecords = await listRecords({
    moduleId: 'experiment',
    recordDate: input.experimentDate
  });
  const existingRecord = existingRecords.find(
    (record) =>
      isExperimentDailyMetadata(record.metadata) &&
      record.metadata.projectTitle === projectTitle &&
      record.metadata.experimentDate === input.experimentDate
  );

  if (existingRecord) {
    return existingRecord;
  }

  const existingDailyRecord = existingRecords.find((record) => isExperimentDailyMetadata(record.metadata));

  if (existingDailyRecord) {
    return existingDailyRecord;
  }

  const fields = createEmptyExperimentFields();
  const metadata: ExperimentDailyMetadata = {
    kind: 'experimentDaily',
    projectTitle,
    experimentDate: input.experimentDate,
    fields
  };

  return createRecord({
    userId: input.userId,
    moduleId: 'experiment',
    recordDate: input.experimentDate,
    title: buildExperimentRecordTitle(projectTitle, input.experimentDate),
    content: buildExperimentContent(projectTitle, input.experimentDate, fields),
    tags: ['experiment', input.experimentDate, projectTitle],
    metadata
  });
}

export async function updateExperimentDailyRecord(
  recordId: string,
  input: {
    experimentDate: string;
    projectTitle: string;
    fields: ExperimentRecordFields;
  }
) {
  const projectTitle = normalizeProjectTitle(input.projectTitle);
  const fields = normalizeFields(input.fields);
  const metadata: ExperimentDailyMetadata = {
    kind: 'experimentDaily',
    projectTitle,
    experimentDate: input.experimentDate,
    fields
  };

  return updateRecord(recordId, {
    moduleId: 'experiment',
    recordDate: input.experimentDate,
    title: buildExperimentRecordTitle(projectTitle, input.experimentDate),
    content: buildExperimentContent(projectTitle, input.experimentDate, fields),
    tags: ['experiment', input.experimentDate, projectTitle],
    metadata
  });
}
