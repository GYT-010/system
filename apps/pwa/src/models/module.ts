import type { ModuleId } from '../types';
import type { PixelPattern } from './pixel';

export type ModuleType = ModuleId;

export interface ModuleSummary {
  type: ModuleType;
  name: string;
  description: string;
  todayCount: number;
  lastUpdatedLabel: string;
  colorToken: ModuleType;
  iconPattern: PixelPattern;
}
