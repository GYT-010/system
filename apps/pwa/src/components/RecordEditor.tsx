import { useEffect, useState } from 'react';
import type { ModuleId, ModuleItem, RecordItem } from '../types';
import { PixelButton } from './PixelButton';

interface RecordEditorProps {
  modules: ModuleItem[];
  selectedModuleId: ModuleId;
  selectedRecord?: RecordItem;
  onCancelEdit: () => void;
  onSave: (input: {
    moduleId: ModuleId;
    title: string;
    content: string;
    tags: string[];
    recordId?: string;
  }) => void;
}

function splitTags(tagsText: string) {
  return tagsText
    .split(',')
    .map((tag) => tag.trim())
    .filter(Boolean);
}

export function RecordEditor({
  modules,
  selectedModuleId,
  selectedRecord,
  onCancelEdit,
  onSave
}: RecordEditorProps) {
  const [moduleId, setModuleId] = useState<ModuleId>(selectedModuleId);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [tagsText, setTagsText] = useState('');

  useEffect(() => {
    setModuleId(selectedRecord?.moduleId ?? selectedModuleId);
    setTitle(selectedRecord?.title ?? '');
    setContent(selectedRecord?.content ?? '');
    setTagsText(selectedRecord?.tags.join(', ') ?? '');
  }, [selectedModuleId, selectedRecord]);

  return (
    <form
      className="record-editor"
      aria-label={selectedRecord ? '编辑记录' : '新增记录'}
      onSubmit={(event) => {
        event.preventDefault();
        onSave({
          recordId: selectedRecord?.id,
          moduleId,
          title,
          content,
          tags: splitTags(tagsText)
        });
      }}
    >
      <div className="section-heading">
        <p className="section-heading__eyebrow">Record</p>
        <h2>{selectedRecord ? '编辑记录' : '新增记录'}</h2>
      </div>

      <label>
        <span>模块</span>
        <select value={moduleId} onChange={(event) => setModuleId(event.target.value as ModuleId)}>
          {modules.map((module) => (
            <option key={module.id} value={module.id}>
              {module.name}
            </option>
          ))}
        </select>
      </label>

      <label>
        <span>标题</span>
        <input
          required
          value={title}
          placeholder="例如：阅读一章 SwiftUI"
          onChange={(event) => setTitle(event.target.value)}
        />
      </label>

      <label>
        <span>内容</span>
        <textarea
          required
          value={content}
          placeholder="记录今天的观察、想法或结果"
          rows={5}
          onChange={(event) => setContent(event.target.value)}
        />
      </label>

      <label>
        <span>标签</span>
        <input value={tagsText} placeholder="用逗号分隔" onChange={(event) => setTagsText(event.target.value)} />
      </label>

      <div className="record-editor__actions">
        <PixelButton type="submit">{selectedRecord ? '保存修改' : '保存记录'}</PixelButton>
        {selectedRecord ? (
          <PixelButton type="button" variant="secondary" onClick={onCancelEdit}>
            取消编辑
          </PixelButton>
        ) : null}
      </div>
    </form>
  );
}
