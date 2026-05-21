import type { ModuleItem, RecordItem } from '../types';

interface RecordListProps {
  modules: ModuleItem[];
  records: RecordItem[];
  selectedRecordId?: string;
  onDelete: (recordId: string) => void;
  onSelect: (record: RecordItem) => void;
}

export function RecordList({ modules, records, selectedRecordId, onDelete, onSelect }: RecordListProps) {
  const moduleNameById = new Map(modules.map((module) => [module.id, module.name]));

  if (records.length === 0) {
    return (
      <section className="record-list record-list--empty" aria-label="记录列表">
        <h2>暂无记录</h2>
        <p>选择模块后添加第一条记录。</p>
      </section>
    );
  }

  return (
    <section className="record-list" aria-label="记录列表">
      <h2>记录列表</h2>
      <div className="record-list__items">
        {records.map((record) => (
          <article
            className={
              record.id === selectedRecordId ? 'record-list__item record-list__item--selected' : 'record-list__item'
            }
            key={record.id}
          >
            <button type="button" onClick={() => onSelect(record)}>
              <span>{moduleNameById.get(record.moduleId) ?? record.moduleId}</span>
              <strong>{record.title}</strong>
              <small>{record.tags.length > 0 ? record.tags.join(' · ') : '无标签'}</small>
            </button>
            <button
              className="record-list__delete"
              type="button"
              aria-label={`删除记录 ${record.title}`}
              onClick={() => onDelete(record.id)}
            >
              删除
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
