import type { ModuleSummary, PixelPattern } from '../models';
import type { ModuleId, ModuleItem, RecordItem } from '../types';

const pixelPatterns: Record<ModuleId, PixelPattern> = {
  study: [
    [true, true, true],
    [true, false, true],
    [true, true, true]
  ],
  experiment: [
    [false, true, false],
    [true, true, true],
    [true, false, true]
  ],
  diet: [
    [true, false, true],
    [true, true, true],
    [false, true, false]
  ],
  travel: [
    [true, true, false],
    [false, true, true],
    [true, false, true]
  ],
  video: [
    [true, false, false],
    [true, true, false],
    [true, false, false]
  ],
  notes: [
    [true, true, true],
    [true, false, false],
    [true, true, true]
  ],
  health: [
    [true, false, true],
    [true, true, true],
    [false, true, false]
  ]
};

function formatLastUpdated(record?: RecordItem) {
  if (!record) {
    return '暂无记录';
  }

  return `${new Date(record.updatedAt).toLocaleTimeString('zh-CN', {
    hour: '2-digit',
    minute: '2-digit'
  })} 更新`;
}

export function toModuleSummary(module: ModuleItem, records: RecordItem[]): ModuleSummary {
  const moduleRecords = records.filter((record) => record.moduleId === module.id && !record.deletedAt);
  const latestRecord = [...moduleRecords].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))[0];

  return {
    type: module.id,
    name: module.name,
    description: module.description,
    todayCount: moduleRecords.length,
    lastUpdatedLabel: formatLastUpdated(latestRecord),
    colorToken: module.id,
    iconPattern: pixelPatterns[module.id]
  };
}
