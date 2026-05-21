import { describe, expect, it, beforeEach } from 'vitest';
import { resetDatabaseForTests } from '../db';
import { initializeDefaultModules, listModules } from './moduleRepository';
import { createRecord, listRecords, softDeleteRecord, updateRecord } from './recordRepository';
import { exportDataToJson } from '../../services/exportService';
import { importDataFromJson } from '../../services/importService';

describe('recordRepository', () => {
  beforeEach(async () => {
    await resetDatabaseForTests();
  });

  it('initializes default modules', async () => {
    const modules = await initializeDefaultModules();

    expect(modules).toHaveLength(7);
    expect(modules.map((module) => module.id)).toContain('study');
  });

  it('creates and lists records by module', async () => {
    await initializeDefaultModules();
    await createRecord({
      moduleId: 'study',
      title: '阅读 SwiftUI',
      content: '复习 View 生命周期',
      tags: ['SwiftUI']
    });
    await createRecord({
      moduleId: 'experiment',
      title: '样品观察',
      content: '记录颜色变化'
    });

    const studyRecords = await listRecords({ moduleId: 'study' });

    expect(studyRecords).toHaveLength(1);
    expect(studyRecords[0].title).toBe('阅读 SwiftUI');
  });

  it('updates records with version bump', async () => {
    const record = await createRecord({
      moduleId: 'notes',
      title: '旧标题',
      content: '旧内容'
    });

    const updatedRecord = await updateRecord(record.id, {
      title: '新标题',
      tags: ['idea', 'daily']
    });

    expect(updatedRecord.version).toBe(2);
    expect(updatedRecord.title).toBe('新标题');
    expect(updatedRecord.tags).toEqual(['idea', 'daily']);
    expect(updatedRecord.updatedAt).toBeTruthy();
  });

  it('soft deletes records and hides them by default', async () => {
    const record = await createRecord({
      moduleId: 'diet',
      title: '午餐',
      content: '米饭和蔬菜'
    });

    await softDeleteRecord(record.id);

    expect(await listRecords()).toHaveLength(0);
    expect(await listRecords({ includeDeleted: true })).toHaveLength(1);
  });

  it('exports and imports records, modules, and settings payloads', async () => {
    await initializeDefaultModules();
    await createRecord({
      moduleId: 'video',
      title: '课程记录',
      content: '看完一节 React 状态管理'
    });

    const backupJson = await exportDataToJson();
    await resetDatabaseForTests();
    await importDataFromJson(backupJson);

    expect(await listModules()).toHaveLength(7);
    expect(await listRecords()).toHaveLength(1);
  });
});
