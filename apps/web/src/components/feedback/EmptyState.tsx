import { Compass } from 'lucide-react';

export function EmptyState({ title, description }: { title: string; description: string }) {
  return (
    <div className="rounded-[var(--radius-lg)] border border-dashed border-primary/20 px-5 py-12 text-center">
      <Compass aria-hidden="true" className="mx-auto size-8 text-accent" />
      <h2 className="mt-4 font-heading text-xl font-bold">{title}</h2>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-text/65">{description}</p>
    </div>
  );
}
