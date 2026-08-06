import type { ReactNode } from 'react';

export type ButtonVariant = 'primary' | 'frosted' | 'dark';
export type ButtonSize = 'md' | 'lg';

export interface ButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  href?: string;
  external?: boolean;
  className?: string;
  children: ReactNode;
  'aria-label'?: string;
}