import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from './App';

describe('App', () => {
  it('renders the LifePixelLog home dashboard MVP', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: 'LifePixelLog' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: '今日生命像素' })).toBeInTheDocument();
    expect(screen.getByLabelText('今日概览')).toHaveTextContent('记录6今日像素');
    expect(screen.getAllByRole('button', { name: /模块，今日/ })).toHaveLength(7);
    expect(screen.getByRole('button', { name: /学习模块/ })).toBeInTheDocument();
    expect(screen.getByText('未连接健康 App')).toBeInTheDocument();
    expect(screen.getByText('连接后显示今日步数')).toBeInTheDocument();
  });
});
