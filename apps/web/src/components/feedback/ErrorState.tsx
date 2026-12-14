import { TriangleAlert } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export function ErrorState({
  title = 'Something went wrong',
  onRetry,
}: {
  title?: string;
  onRetry?: () => void;
}) {
  return (
    <div
      role="alert"
      className="rounded-[var(--radius-lg)] border border-accent/40 bg-accent/10 px-5 py-10 text-center"
    >
      <TriangleAlert aria-hidden="true" className="mx-auto size-8 text-primary" />
      <h2 className="mt-4 font-heading text-xl font-bold">{title}</h2>
      {onRetry && (
        <Button className="mt-5" onClick={onRetry}>
          Try again
        </Button>
      )}
    </div>
  );
}
