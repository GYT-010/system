import type { ButtonHTMLAttributes, ReactNode } from 'react';

interface PixelButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'secondary';
}

export function PixelButton({ children, className = '', variant = 'primary', ...props }: PixelButtonProps) {
  return (
    <button className={`pixel-button pixel-button--${variant} ${className}`.trim()} type="button" {...props}>
      {children}
    </button>
  );
}
