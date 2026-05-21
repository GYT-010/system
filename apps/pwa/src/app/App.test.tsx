import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from './App';

describe('App', () => {
  it('renders the LifePixelLog home shell', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: 'LifePixelLog' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /学习模块/ })).toBeInTheDocument();
    expect(screen.getByText('未连接健康 App')).toBeInTheDocument();
  });
});
