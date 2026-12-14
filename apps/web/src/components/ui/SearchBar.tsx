import { Search } from 'lucide-react';
import type { FormEvent } from 'react';

export function SearchBar({
  placeholder = 'Search countries or cities',
  value,
  onChange,
  onSubmit,
}: {
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  onSubmit?: (value: string) => void;
}) {
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSubmit?.(value ?? '');
  }

  return (
    <form
      role="search"
      onSubmit={submit}
      className="flex min-h-12 w-full items-center gap-3 rounded-full border border-primary/15 bg-white px-4 shadow-sm"
    >
      <Search aria-hidden="true" className="size-5 shrink-0 text-primary/70" />
      <label className="sr-only" htmlFor="destination-search">
        Search destinations
      </label>
      <input
        id="destination-search"
        type="search"
        value={value}
        onChange={(event) => onChange?.(event.target.value)}
        placeholder={placeholder}
        className="min-w-0 flex-1 border-0 bg-transparent py-3 text-base text-text outline-none placeholder:text-text/50"
      />
    </form>
  );
}
