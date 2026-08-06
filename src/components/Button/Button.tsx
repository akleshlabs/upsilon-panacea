import Link from 'next/link';
import { cn } from '@/lib/utils/cn';
import type { ButtonProps, ButtonSize, ButtonVariant } from './Button.types';

const BASE =
  'inline-flex min-h-11 items-center justify-center gap-2 font-semibold select-none transition-colors duration-200';

const SIZES: Record<ButtonSize, string> = {
  md: 'px-6 text-sm',
  lg: 'min-h-[52px] px-8 text-base',
};

const VARIANTS: Record<ButtonVariant, string> = {
  primary: 'bg-brand text-black hover:bg-brand-bright active:bg-brand-deep',
  frosted: 'bg-white/10 text-white hover:bg-white/20 active:bg-white/25',
  dark: 'bg-black text-white hover:bg-brand hover:text-black',
};

export function Button({
  variant = 'primary',
  size = 'md',
  href,
  external = false,
  className,
  children,
  'aria-label': ariaLabel,
}: ButtonProps) {
  const classes = cn(BASE, SIZES[size], VARIANTS[variant], className);
  
  // Invert cursor theme when hovering over primary (orange) buttons
  const invertTheme = variant === 'primary' ? { 'data-cursor-theme': 'invert' as const } : {};

  if (href) {
    if (external) {
      return (
        <a href={href} className={classes} aria-label={ariaLabel} rel="noreferrer" {...invertTheme}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} aria-label={ariaLabel} {...invertTheme}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" className={classes} aria-label={ariaLabel} {...invertTheme}>
      {children}
    </button>
  );
}