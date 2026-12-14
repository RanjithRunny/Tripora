import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', type = 'button', ...props }, ref) => (
    <button
      ref={ref}
      type={type}
      className={cn(
        'inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-accent/50 disabled:pointer-events-none disabled:opacity-50',
        variant === 'primary' && 'bg-primary text-white hover:bg-primary/90',
        variant === 'secondary' && 'bg-secondary text-text hover:bg-secondary/80',
        variant === 'outline' &&
          'border border-primary/20 bg-transparent text-primary hover:bg-primary/5',
        variant === 'ghost' && 'text-primary hover:bg-primary/5',
        size === 'sm' && 'min-h-9 px-3 text-xs',
        size === 'lg' && 'min-h-12 px-7',
        className,
      )}
      {...props}
    />
  ),
);
Button.displayName = 'Button';
