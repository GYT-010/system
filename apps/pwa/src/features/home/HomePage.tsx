import { EmptyStateView, PixelHeaderView, PixelModuleCard } from '../../components';
import { getHomeDashboardMock } from '../../services/mockDataService';

export function HomePage() {
  const dashboard = getHomeDashboardMock();

  return (
    <main className="app-shell">
      <PixelHeaderView
        dateLabel={dashboard.dateLabel}
        greeting={dashboard.greeting}
        healthSummary={dashboard.healthSummary}
        todayFocusLabel={dashboard.todayFocusLabel}
        todayRecordCount={dashboard.todayRecordCount}
        userProfile={dashboard.userProfile}
      />

      <section className="today-summary" aria-label="今日概览">
        <article>
          <span>记录</span>
          <strong>{dashboard.todayRecordCount}</strong>
          <small>今日像素</small>
        </article>
        <article>
          <span>健康</span>
          <strong>未连接</strong>
          <small>{dashboard.healthSummary.stepCountLabel}</small>
        </article>
        <article>
          <span>重点</span>
          <strong>{dashboard.todayFocusLabel}</strong>
          <small>继续推进</small>
        </article>
      </section>

      <section className="module-grid-section" aria-labelledby="module-grid-title">
        <div className="section-heading">
          <p className="section-heading__eyebrow">Modules · {dashboard.modules.length}</p>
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
        message="今天还有旅行和健康模块没有记录，可以先补一条简短备注。"
        title="待补充像素"
      />
    </main>
  );
}
