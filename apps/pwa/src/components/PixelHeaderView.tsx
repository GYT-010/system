import type { HealthSummary, UserProfile } from '../models';

interface PixelHeaderViewProps {
  dateLabel: string;
  healthSummary: HealthSummary;
  todayRecordCount: number;
  userProfile: UserProfile;
}

export function PixelHeaderView({
  dateLabel,
  healthSummary,
  todayRecordCount,
  userProfile
}: PixelHeaderViewProps) {
  return (
    <header className="pixel-header">
      <div className="pixel-header__avatar" aria-label="个人头像占位">
        {userProfile.avatarInitials}
      </div>
      <div className="pixel-header__content">
        <p className="pixel-header__eyebrow">{dateLabel}</p>
        <h1 className="pixel-header__title">LifePixelLog</h1>
        <p className="pixel-header__subtitle">{userProfile.displayName}</p>
        <div className="pixel-header__stats" aria-label="今日摘要">
          <span>今日记录 {todayRecordCount} 条</span>
          <span>{healthSummary.stepCountLabel}</span>
        </div>
        {!healthSummary.isConnected ? (
          <div className="pixel-health-hint" role="status">
            {healthSummary.statusLabel}
          </div>
        ) : null}
      </div>
    </header>
  );
}
