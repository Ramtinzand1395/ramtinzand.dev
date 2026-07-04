import type { AnchorHTMLAttributes, PropsWithChildren } from 'react';
import { cn } from '../utils/cn';

type GradientButtonProps = PropsWithChildren<AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: 'primary' | 'ghost' }>;

export const GradientButton = ({ children, className, variant = 'primary', ...props }: GradientButtonProps) => (
  <a
    className={cn(
      'focus-ring group relative inline-flex min-h-12 items-center justify-center overflow-hidden rounded-2xl px-6 py-3 text-sm font-bold transition-all duration-500 active:scale-95',
      variant === 'primary'
        ? 'bg-gradient-to-l from-primary via-accent to-secondary text-ink shadow-[0_0_45px_rgba(0,229,255,.24)] hover:shadow-[0_0_70px_rgba(0,229,255,.34)]'
        : 'glass text-white hover:border-primary/35 hover:text-primary',
      className,
    )}
    {...props}
  >
    <span className="absolute inset-0 translate-x-full bg-white/25 transition-transform duration-700 group-hover:translate-x-[-120%]" />
    <span className="relative z-10">{children}</span>
  </a>
);
