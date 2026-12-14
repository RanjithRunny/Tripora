import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

export function SectionHeading({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('space-y-2', className)} {...props} />;
}
