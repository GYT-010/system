import type { HomeDashboard, ModuleSummary, UserProfile } from '../models';
import { formatTodayLabel } from './dateService';

const pixelPatterns = {
  book: [
    [true, true, true],
    [true, false, true],
    [true, true, true]
  ],
  flask: [
    [false, true, false],
    [true, true, true],
    [true, false, true]
  ],
  bowl: [
    [true, false, true],
    [true, true, true],
    [false, true, false]
  ],
  map: [
    [true, true, false],
    [false, true, true],
    [true, false, true]
  ],
  play: [
    [true, false, false],
    [true, true, false],
    [true, false, false]
  ],
  note: [
    [true, true, true],
    [true, false, false],
    [true, true, true]
  ],
  heart: [
    [true, false, true],
    [true, true, true],
    [false, true, false]
  ]
} as const;

const userProfile: UserProfile = {
  id: 'mock-user-profile',
  displayName: 'Life Recorder',
  avatarInitials: 'LP',
  createdAt: '2026-05-20T00:00:00.000Z',
  updatedAt: '2026-05-20T00:00:00.000Z'
};

const modules: ModuleSummary[] = [
  {
    type: 'study',
    name: '学习',
    description: '科目、笔记、时长',
    todayCount: 2,
    lastUpdatedLabel: '09:20 更新',
    colorToken: 'study',
    iconPattern: pixelPatterns.book
  },
  {
    type: 'experiment',
    name: '实验',
    description: '项目、条件、现象',
    todayCount: 1,
    lastUpdatedLabel: '11:05 更新',
    colorToken: 'experiment',
    iconPattern: pixelPatterns.flask
  },
  {
    type: 'diet',
    name: '饮食',
    description: '餐次、心情、备注',
    todayCount: 1,
    lastUpdatedLabel: '12:30 更新',
    colorToken: 'diet',
    iconPattern: pixelPatterns.bowl
  },
  {
    type: 'travel',
    name: '旅游',
    description: '地点、游记、照片',
    todayCount: 0,
    lastUpdatedLabel: '暂无记录',
    colorToken: 'travel',
    iconPattern: pixelPatterns.map
  },
  {
    type: 'video',
    name: '视频',
    description: '课程、电影、素材',
    todayCount: 1,
    lastUpdatedLabel: '15:40 更新',
    colorToken: 'video',
    iconPattern: pixelPatterns.play
  },
  {
    type: 'notes',
    name: '日常笔记',
    description: '想法、待办、情绪',
    todayCount: 1,
    lastUpdatedLabel: '刚刚更新',
    colorToken: 'notes',
    iconPattern: pixelPatterns.note
  },
  {
    type: 'health',
    name: '健康',
    description: '步数、睡眠、心率',
    todayCount: 0,
    lastUpdatedLabel: 'PWA 阶段占位',
    colorToken: 'health',
    iconPattern: pixelPatterns.heart
  }
];

export function getHomeDashboardMock(): HomeDashboard {
  return {
    userProfile,
    dateLabel: formatTodayLabel(),
    greeting: '今天也收集一点生命像素',
    todayRecordCount: modules.reduce((sum, module) => sum + module.todayCount, 0),
    todayFocusLabel: '学习 + 实验',
    healthSummary: {
      isConnected: false,
      stepCountLabel: '步数占位',
      statusLabel: '未连接健康 App'
    },
    modules
  };
}
