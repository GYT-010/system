import type { ModuleSummary } from '../models';
import { PixelIconView } from './PixelIconView';

interface PixelModuleCardProps {
  isSelected?: boolean;
  module: ModuleSummary;
  onSelect?: () => void;
}

export function PixelModuleCard({ isSelected = false, module, onSelect }: PixelModuleCardProps) {
  return (
    <button
      className={`pixel-module-card pixel-module-card--${module.colorToken}${
        isSelected ? ' pixel-module-card--selected' : ''
      }`}
      type="button"
      aria-pressed={isSelected}
      aria-label={`${module.name}模块，今日${module.todayCount}条记录`}
      onClick={onSelect}
    >
      <PixelIconView
        label={`${module.name}像素图标`}
        pattern={module.iconPattern}
        tone={module.colorToken}
      />
      <span className="pixel-module-card__content">
        <span className="pixel-module-card__topline">
          <span className="pixel-module-card__name">{module.name}</span>
          <span className="pixel-module-card__count">{module.todayCount}</span>
        </span>
        <span className="pixel-module-card__description">{module.description}</span>
        <span className="pixel-module-card__meta">
          今日 {module.todayCount} 条 · {module.lastUpdatedLabel}
        </span>
      </span>
    </button>
  );
}
