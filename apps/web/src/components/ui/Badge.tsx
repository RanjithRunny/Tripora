import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

export function Badge({ className, ...props }: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        'inline-flex min-h-7 items-center rounded-full border border-primary/10 bg-secondary/35 px-3 py-1 text-xs font-semibold text-primary',
        className,
      )}
      {...props}
    />
  );
}
