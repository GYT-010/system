export interface ProfileItem {
  id: string;
  userId?: string;
  displayName: string;
  avatarMediaId?: string;
  createdAt: string;
  updatedAt: string;
  syncStatus: 'local' | 'pending' | 'synced' | 'conflict';
  version: number;
}
