import type { ModuleItem } from '../types';
import { nowIso } from '../utils/date';

export const DATABASE_NAME = 'LifePixelLog';
export const DATABASE_VERSION = 2;

export const databaseStores = {
  profiles: 'id, userId, updatedAt, syncStatus',
  records: 'id, userId, moduleId, recordDate, createdAt, updatedAt, deletedAt, syncStatus, version, *tags',
  modules: 'id, order, enabled, updatedAt',
  media: 'id, userId, moduleId, recordId, updatedAt, deletedAt, syncStatus, version',
  settings: 'key, updatedAt'
};

export function createDefaultModules(timestamp = nowIso()): ModuleItem[] {
  return [
    {
      id: 'study',
      name: '学习',
      icon: 'book',
      color: '#A8D8B9',
      description: '科目、笔记、时长',
      order: 10,
      enabled: true,
      createdAt: timestamp,
      updatedAt: timestamp
    },
    {
      id: 'experiment',
      name: '实验',
      icon: 'flask',
      color: '#B8C7F2',
      description: '项目、条件、现象',
      order: 20,
      enabled: true,
      createdAt: timestamp,
      updatedAt: timestamp
    },
    {
      id: 'diet',
      name: '饮食',
      icon: 'bowl',
      color: '#F3C7A6',
      description: '餐次、心情、备注',
      order: 30,
      enabled: true,
      createdAt: timestamp,
      updatedAt: timestamp
    },
    {
      id: 'travel',
      name: '旅游',
      icon: 'map',
      color: '#B8E1E6',
      description: '地点、游记、照片',
      order: 40,
      enabled: true,
      createdAt: timestamp,
      updatedAt: timestamp
    },
    {
      id: 'video',
      name: '视频',
      icon: 'play',
      color: '#D7C2F2',
      description: '课程、电影、素材',
      order: 50,
      enabled: true,
      createdAt: timestamp,
      updatedAt: timestamp
    },
    {
      id: 'notes',
      name: '日常笔记',
      icon: 'note',
      color: '#F0D98C',
      description: '想法、待办、情绪',
      order: 60,
      enabled: true,
      createdAt: timestamp,
      updatedAt: timestamp
    },
    {
      id: 'health',
      name: '健康',
      icon: 'heart',
      color: '#F0A8A8',
      description: '步数、睡眠、心率',
      order: 70,
      enabled: true,
      createdAt: timestamp,
      updatedAt: timestamp
    }
  ];
}
