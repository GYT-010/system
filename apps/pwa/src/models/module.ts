import type { PixelPattern } from './pixel';

export type ModuleType =
  | 'study'
  | 'experiment'
  | 'diet'
  | 'travel'
  | 'video'
  | 'notes'
  | 'health';

export interface ModuleSummary {
  type: ModuleType;
  name: string;
  description: string;
  todayCount: number;
  lastUpdatedLabel: string;
  colorToken: ModuleType;
  iconPattern: PixelPattern;
}
