import type { HealthSummary, UserProfile } from '../models';

interface PixelHeaderViewProps {
  dateLabel: string;
  greeting: string;
  healthSummary: HealthSummary;
  todayFocusLabel: string;
  todayRecordCount: number;
  userProfile: UserProfile;
}

export function PixelHeaderView({
  dateLabel,
  greeting,
  healthSummary,
  todayFocusLabel,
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
        <p className="pixel-header__subtitle">
          {userProfile.displayName} · {greeting}
        </p>
        <div className="pixel-header__stats" aria-label="今日摘要">
          <span>今日记录 {todayRecordCount} 条</span>
          <span>重点 {todayFocusLabel}</span>
          <span>{healthSummary.stepCountLabel}</span>
        </div>
        {!healthSummary.isConnected ? (
          <div className="pixel-health-hint" role="status">
            <strong>{healthSummary.statusLabel}</strong>
            <span>连接后显示今日步数</span>
          </div>
        ) : null}
      </div>
    </header>
  );
}
