import { beforeEach, describe, expect, it } from 'vitest';
import { resetDatabaseForTests } from '../db';
import {
  createEmptyExperimentFields,
  getOrCreateExperimentDailyRecord,
  isExperimentDailyMetadata,
  updateExperimentDailyRecord
} from './experimentRepository';
import { listRecords } from './recordRepository';

describe('experimentRepository', () => {
  beforeEach(async () => {
    await resetDatabaseForTests();
  });

  it('gets or creates one daily experiment record for the same project and date', async () => {
    const firstRecord = await getOrCreateExperimentDailyRecord({
      experimentDate: '2026-05-21',
      projectTitle: 'Hydrogel A'
    });
    const secondRecord = await getOrCreateExperimentDailyRecord({
      experimentDate: '2026-05-21',
      projectTitle: 'Hydrogel A'
    });
    const experimentRecords = await listRecords({
      moduleId: 'experiment',
      recordDate: '2026-05-21'
    });

    expect(secondRecord.id).toBe(firstRecord.id);
    expect(experimentRecords).toHaveLength(1);
    expect(firstRecord.recordDate).toBe('2026-05-21');
    expect(firstRecord.tags).toEqual(['experiment', '2026-05-21', 'Hydrogel A']);
  });

  it('updates structured experiment fields and keeps them in record metadata', async () => {
    const record = await getOrCreateExperimentDailyRecord({
      experimentDate: '2026-05-21',
      projectTitle: 'Hydrogel A'
    });
    const fields = {
      ...createEmptyExperimentFields(),
      purpose: 'Compare gel strength',
      sampleInfo: 'A1 / A2',
      resultSummary: 'A2 is more stable',
      todos: 'Repeat with lower temperature'
    };

    const updatedRecord = await updateExperimentDailyRecord(record.id, {
      experimentDate: '2026-05-21',
      projectTitle: 'Hydrogel A',
      fields
    });
    const recordsByDate = await listRecords({
      moduleId: 'experiment',
      recordDate: '2026-05-21'
    });

    expect(updatedRecord.version).toBe(2);
    expect(updatedRecord.content).toContain('Compare gel strength');
    expect(recordsByDate).toHaveLength(1);
    expect(isExperimentDailyMetadata(updatedRecord.metadata)).toBe(true);

    if (isExperimentDailyMetadata(updatedRecord.metadata)) {
      expect(updatedRecord.metadata.fields.resultSummary).toBe('A2 is more stable');
      expect(updatedRecord.metadata.projectTitle).toBe('Hydrogel A');
    }
  });
});
