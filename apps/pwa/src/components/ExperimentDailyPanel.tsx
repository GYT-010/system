import type { ExperimentRecordFields, RecordItem } from '../types';
import { PixelButton } from './PixelButton';

interface ExperimentDailyPanelProps {
  experimentDate: string;
  fields: ExperimentRecordFields;
  isLoading: boolean;
  projectTitle: string;
  record?: RecordItem;
  onDateChange: (date: string) => void;
  onFieldChange: (field: keyof ExperimentRecordFields, value: string | string[]) => void;
  onProjectTitleChange: (projectTitle: string) => void;
  onSave: () => void;
}

const fieldLabels: Array<{
  field: keyof Omit<ExperimentRecordFields, 'attachmentPlaceholders'>;
  label: string;
  rows?: number;
}> = [
  { field: 'purpose', label: '实验目的', rows: 2 },
  { field: 'sampleInfo', label: '样品信息', rows: 2 },
  { field: 'conditions', label: '实验条件', rows: 2 },
  { field: 'steps', label: '实验步骤', rows: 4 },
  { field: 'observations', label: '现象记录', rows: 3 },
  { field: 'resultSummary', label: '结果总结', rows: 3 },
  { field: 'todos', label: '待办事项', rows: 2 }
];

export function ExperimentDailyPanel({
  experimentDate,
  fields,
  isLoading,
  projectTitle,
  record,
  onDateChange,
  onFieldChange,
  onProjectTitleChange,
  onSave
}: ExperimentDailyPanelProps) {
  return (
    <section className="experiment-panel" aria-label="实验每日记录">
      <div className="experiment-panel__header">
        <div>
          <p>Experiment Daily Record</p>
          <h2>按日期记录实验</h2>
        </div>
        <span>{record ? `version ${record.version}` : 'draft'}</span>
      </div>

      <div className="experiment-panel__controls">
        <label>
          <span>实验日期</span>
          <input type="date" value={experimentDate} onChange={(event) => onDateChange(event.target.value)} />
        </label>
        <label>
          <span>实验项目</span>
          <input value={projectTitle} onChange={(event) => onProjectTitleChange(event.target.value)} />
        </label>
      </div>

      <div className="experiment-panel__grid">
        {fieldLabels.map(({ field, label, rows }) => (
          <label key={field}>
            <span>{label}</span>
            <textarea
              rows={rows}
              value={fields[field]}
              onChange={(event) => onFieldChange(field, event.target.value)}
            />
          </label>
        ))}
      </div>

      <label className="experiment-panel__attachments">
        <span>图片附件占位</span>
        <textarea
          rows={2}
          value={fields.attachmentPlaceholders.join('\n')}
          onChange={(event) =>
            onFieldChange(
              'attachmentPlaceholders',
              event.target.value
                .split('\n')
                .map((item) => item.trim())
                .filter(Boolean)
            )
          }
          placeholder="后续接入 Photos 或媒体管理；当前只记录占位说明"
        />
      </label>

      <div className="experiment-panel__actions">
        <PixelButton disabled={isLoading || !experimentDate} onClick={onSave}>
          保存当天实验记录
        </PixelButton>
      </div>
    </section>
  );
}
