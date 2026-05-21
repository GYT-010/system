import type { HealthSummary } from './health';
import type { ModuleSummary } from './module';
import type { UserProfile } from './userProfile';

export interface HomeDashboard {
  userProfile: UserProfile;
  dateLabel: string;
  greeting: string;
  todayRecordCount: number;
  todayFocusLabel: string;
  healthSummary: HealthSummary;
  modules: ModuleSummary[];
}
