import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { resetDatabaseForTests } from '../db/db';
import App from './App';

describe('App', () => {
  beforeEach(async () => {
    await resetDatabaseForTests();
  });

  it('renders the LifePixelLog home dashboard MVP', async () => {
    render(<App />);

    expect(await screen.findByRole('heading', { name: 'LifePixelLog' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: '今日生命像素' })).toBeInTheDocument();
    expect(screen.getByLabelText('今日概览')).toHaveTextContent('记录0今日像素');
    expect(await screen.findAllByRole('button', { name: /模块，今日/ })).toHaveLength(7);
    expect(screen.getByRole('button', { name: /学习模块/ })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText('未连接健康 App')).toBeInTheDocument();
    expect(screen.getByText('连接后显示今日步数')).toBeInTheDocument();
  });

  it('creates, filters, edits, and soft deletes a record', async () => {
    render(<App />);

    expect(await screen.findByRole('button', { name: /学习模块/ })).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText('标题'), { target: { value: 'SwiftUI 复习' } });
    fireEvent.change(screen.getByLabelText('内容'), { target: { value: '整理 View 和 State 笔记' } });
    fireEvent.change(screen.getByLabelText('标签'), { target: { value: 'swift, ui' } });
    fireEvent.click(screen.getByRole('button', { name: '保存记录' }));

    expect(await screen.findByText('SwiftUI 复习')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /实验模块/ }));
    await waitFor(() => expect(screen.queryByText('SwiftUI 复习')).not.toBeInTheDocument());

    fireEvent.click(screen.getByRole('button', { name: /学习模块/ }));
    fireEvent.click(await screen.findByText('SwiftUI 复习'));
    fireEvent.change(screen.getByDisplayValue('SwiftUI 复习'), {
      target: { value: 'SwiftUI 进阶' }
    });
    fireEvent.click(screen.getByRole('button', { name: '保存修改' }));

    expect(await screen.findByText('SwiftUI 进阶')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: '删除记录 SwiftUI 进阶' }));
    await waitFor(() => expect(screen.queryByText('SwiftUI 进阶')).not.toBeInTheDocument());
  });
});
