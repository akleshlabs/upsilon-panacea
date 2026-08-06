import type { ReactNode } from 'react';
import { cn } from '@/lib/utils/cn';

interface ContainerProps {
  className?: string;
  children: ReactNode;
}

export function Container({ className, children }: ContainerProps) {
  return <div className={cn('mx-auto w-full max-w-330 px-5 md:px-8', className)}>{children}</div>;
}