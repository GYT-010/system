export type ModuleId = 'study' | 'experiment' | 'diet' | 'travel' | 'video' | 'notes' | 'health';

export interface ModuleItem {
  id: ModuleId;
  name: string;
  icon: string;
  color: string;
  description: string;
  order: number;
  enabled: boolean;
  createdAt: string;
  updatedAt: string;
}
