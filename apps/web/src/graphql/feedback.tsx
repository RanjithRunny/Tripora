import { Button } from '@/components/ui/Button';
export function QueryFeedback({
  loading,
  error,
  refetch,
}: {
  loading: boolean;
  error?: unknown;
  refetch: () => Promise<unknown>;
}) {
  if (loading)
    return (
      <p role="status" className="p-6">
        Loading travel data…
      </p>
    );
  if (error)
    return (
      <div role="alert" className="p-6">
        Travel data is unavailable.{' '}
        <Button onClick={() => void refetch().catch(() => undefined)}>Try again</Button>
      </div>
    );
  return null;
}
