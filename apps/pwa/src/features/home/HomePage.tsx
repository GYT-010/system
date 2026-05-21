import { EmptyStateView, PixelHeaderView, PixelModuleCard } from '../../components';
import { getHomeDashboardMock } from '../../services/mockDataService';

export function HomePage() {
  const dashboard = getHomeDashboardMock();

  return (
    <main className="app-shell">
      <PixelHeaderView
        dateLabel={dashboard.dateLabel}
        healthSummary={dashboard.healthSummary}
        todayRecordCount={dashboard.todayRecordCount}
        userProfile={dashboard.userProfile}
      />

      <section className="module-grid-section" aria-labelledby="module-grid-title">
        <div className="section-heading">
          <p className="section-heading__eyebrow">Modules</p>
          <h2 id="module-grid-title">今日生命像素</h2>
        </div>
        <div className="module-grid">
          {dashboard.modules.map((module) => (
            <PixelModuleCard key={module.type} module={module} />
          ))}
        </div>
      </section>

      <EmptyStateView
        actionLabel="添加第一条记录"
        message="Phase 1 先建立可运行骨架，后续阶段会逐步接入真实记录流程。"
        title="记录入口准备中"
      />
    </main>
  );
}
