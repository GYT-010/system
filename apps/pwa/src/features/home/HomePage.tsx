import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  EmptyStateView,
  ExperimentDailyPanel,
  PixelHeaderView,
  PixelModuleCard,
  RecordEditor,
  RecordList,
  SearchBar
} from '../../components';
import {
  DEFAULT_EXPERIMENT_PROJECT_TITLE,
  createRecord,
  createEmptyExperimentFields,
  getExperimentFields,
  getOrCreateExperimentDailyRecord,
  initializeDefaultModules,
  isExperimentDailyMetadata,
  listRecords,
  softDeleteRecord,
  updateExperimentDailyRecord,
  updateRecord
} from '../../db/repositories';
import { createBackupJson, restoreBackupJson } from '../../services/backupService';
import { getTodayIsoDate } from '../../services/dateService';
import { getHomeDashboardMock } from '../../services/mockDataService';
import { toModuleSummary } from '../../services/modulePresentation';
import type { ExperimentRecordFields, ModuleId, ModuleItem, RecordItem } from '../../types';

function recordMatchesSearch(record: RecordItem, query: string) {
  const normalizedQuery = query.trim().toLowerCase();

  if (!normalizedQuery) {
    return true;
  }

  return [record.title, record.content, record.tags.join(' ')]
    .join(' ')
    .toLowerCase()
    .includes(normalizedQuery);
}

export function HomePage() {
  const dashboardBase = getHomeDashboardMock();
  const [modules, setModules] = useState<ModuleItem[]>([]);
  const [records, setRecords] = useState<RecordItem[]>([]);
  const [selectedModuleId, setSelectedModuleId] = useState<ModuleId>('study');
  const [selectedRecord, setSelectedRecord] = useState<RecordItem>();
  const [searchQuery, setSearchQuery] = useState('');
  const [backupMessage, setBackupMessage] = useState('');
  const [experimentDate, setExperimentDate] = useState(getTodayIsoDate());
  const [experimentProjectTitle, setExperimentProjectTitle] = useState(DEFAULT_EXPERIMENT_PROJECT_TITLE);
  const [experimentFields, setExperimentFields] = useState<ExperimentRecordFields>(() => createEmptyExperimentFields());
  const [experimentRecord, setExperimentRecord] = useState<RecordItem>();
  const [isExperimentLoading, setIsExperimentLoading] = useState(false);

  const refreshRecords = useCallback(async () => {
    setRecords(await listRecords());
  }, []);

  useEffect(() => {
    let isActive = true;

    async function loadDashboardData() {
      const initializedModules = await initializeDefaultModules();
      const storedRecords = await listRecords();

      if (isActive) {
        setModules(initializedModules);
        setRecords(storedRecords);
      }
    }

    void loadDashboardData();

    return () => {
      isActive = false;
    };
  }, []);

  useEffect(() => {
    if (selectedModuleId !== 'experiment' || !experimentDate) {
      return;
    }

    let isActive = true;

    async function loadExperimentRecord() {
      setIsExperimentLoading(true);
      const dailyRecord = await getOrCreateExperimentDailyRecord({
        experimentDate,
        projectTitle: DEFAULT_EXPERIMENT_PROJECT_TITLE
      });

      if (isActive) {
        setExperimentRecord(dailyRecord);
        setExperimentProjectTitle(
          isExperimentDailyMetadata(dailyRecord.metadata)
            ? dailyRecord.metadata.projectTitle
            : DEFAULT_EXPERIMENT_PROJECT_TITLE
        );
        setExperimentFields(getExperimentFields(dailyRecord));
        await refreshRecords();
        setIsExperimentLoading(false);
      }
    }

    void loadExperimentRecord();

    return () => {
      isActive = false;
    };
  }, [experimentDate, refreshRecords, selectedModuleId]);

  const moduleSummaries = useMemo(
    () => modules.map((module) => toModuleSummary(module, records)),
    [modules, records]
  );
  const selectedModule = modules.find((module) => module.id === selectedModuleId) ?? modules[0];
  const visibleRecords = records.filter(
    (record) => record.moduleId === selectedModuleId && recordMatchesSearch(record, searchQuery)
  );
  const dashboard = {
    ...dashboardBase,
    modules: moduleSummaries,
    todayFocusLabel: selectedModule?.name ?? dashboardBase.todayFocusLabel,
    todayRecordCount: records.length
  };

  async function handleSaveRecord(input: {
    moduleId: ModuleId;
    title: string;
    content: string;
    tags: string[];
    recordId?: string;
  }) {
    if (input.recordId) {
      await updateRecord(input.recordId, input);
    } else {
      await createRecord(input);
    }

    setSelectedRecord(undefined);
    await refreshRecords();
  }

  async function handleDeleteRecord(recordId: string) {
    await softDeleteRecord(recordId);

    if (selectedRecord?.id === recordId) {
      setSelectedRecord(undefined);
    }

    if (experimentRecord?.id === recordId) {
      setExperimentRecord(undefined);
      setExperimentFields(createEmptyExperimentFields());
    }

    await refreshRecords();
  }

  function handleSelectRecord(record: RecordItem) {
    setSelectedRecord(record);

    if (record.moduleId === 'experiment' && isExperimentDailyMetadata(record.metadata)) {
      setExperimentRecord(record);
      setExperimentDate(record.metadata.experimentDate);
      setExperimentProjectTitle(record.metadata.projectTitle);
      setExperimentFields(getExperimentFields(record));
    }
  }

  function handleExperimentDateChange(date: string) {
    setExperimentDate(date);
    setSelectedRecord(undefined);
  }

  function handleExperimentFieldChange(field: keyof ExperimentRecordFields, value: string | string[]) {
    setExperimentFields((currentFields) => ({
      ...currentFields,
      [field]: value
    }));
  }

  async function handleSaveExperimentRecord() {
    const activeRecord =
      experimentRecord ??
      (await getOrCreateExperimentDailyRecord({
        experimentDate,
        projectTitle: experimentProjectTitle
      }));
    const updatedRecord = await updateExperimentDailyRecord(activeRecord.id, {
      experimentDate,
      projectTitle: experimentProjectTitle,
      fields: experimentFields
    });

    setExperimentRecord(updatedRecord);
    setExperimentFields(getExperimentFields(updatedRecord));
    setSelectedRecord(undefined);
    await refreshRecords();
  }

  async function handleExport() {
    const backupJson = await createBackupJson();
    const backupBlob = new Blob([backupJson], { type: 'application/json' });
    const backupUrl = URL.createObjectURL(backupBlob);
    const downloadLink = document.createElement('a');

    downloadLink.href = backupUrl;
    downloadLink.download = `lifepixellog-backup-${new Date().toISOString().slice(0, 10)}.json`;
    downloadLink.click();
    URL.revokeObjectURL(backupUrl);
    setBackupMessage('已生成 JSON 备份');
  }

  async function handleImport(file?: File) {
    if (!file) {
      return;
    }

    await restoreBackupJson(await file.text());
    setModules(await initializeDefaultModules());
    await refreshRecords();
    setSelectedRecord(undefined);
    setBackupMessage('已导入 JSON 备份');
  }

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
            <PixelModuleCard
              isSelected={module.type === selectedModuleId}
              key={module.type}
              module={module}
              onSelect={() => {
                setSelectedModuleId(module.type);
                setSelectedRecord(undefined);
              }}
            />
          ))}
        </div>
      </section>

      <section className="records-workspace" aria-label="记录工作区">
        <div className="records-toolbar">
          <SearchBar query={searchQuery} onQueryChange={setSearchQuery} />
          <div className="backup-actions" aria-label="备份操作">
            <button type="button" onClick={handleExport}>
              导出 JSON
            </button>
            <label>
              导入 JSON
              <input
                type="file"
                accept="application/json"
                onChange={(event) => void handleImport(event.target.files?.[0])}
              />
            </label>
          </div>
        </div>
        {backupMessage ? <p className="backup-message">{backupMessage}</p> : null}

        {selectedModuleId === 'experiment' ? (
          <ExperimentDailyPanel
            experimentDate={experimentDate}
            fields={experimentFields}
            isLoading={isExperimentLoading}
            projectTitle={experimentProjectTitle}
            record={experimentRecord}
            onDateChange={handleExperimentDateChange}
            onFieldChange={handleExperimentFieldChange}
            onProjectTitleChange={setExperimentProjectTitle}
            onSave={() => void handleSaveExperimentRecord()}
          />
        ) : (
          <RecordEditor
            modules={modules}
            selectedModuleId={selectedModuleId}
            selectedRecord={selectedRecord}
            onCancelEdit={() => setSelectedRecord(undefined)}
            onSave={(input) => void handleSaveRecord(input)}
          />
        )}

        <RecordList
          modules={modules}
          records={visibleRecords}
          selectedRecordId={selectedRecord?.id}
          onDelete={(recordId) => void handleDeleteRecord(recordId)}
          onSelect={handleSelectRecord}
        />
      </section>

      {records.length === 0 ? (
        <EmptyStateView
          actionLabel="添加第一条记录"
          message="从上方表单写下今天的学习、实验或生活片段，数据会保存在本机 IndexedDB。"
          title="待补充像素"
        />
      ) : null}
    </main>
  );
}
