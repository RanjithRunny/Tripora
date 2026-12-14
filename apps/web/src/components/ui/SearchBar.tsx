import { Search } from 'lucide-react';

export function SearchBar({
  placeholder = 'Search countries or cities',
}: {
  placeholder?: string;
}) {
  return (
    <label className="flex min-h-12 w-full items-center gap-3 rounded-full border border-primary/15 bg-white px-4 shadow-sm">
      <Search aria-hidden="true" className="size-5 shrink-0 text-primary/70" />
      <span className="sr-only">Search destinations</span>
      <input
        type="search"
        placeholder={placeholder}
        className="min-w-0 flex-1 border-0 bg-transparent py-3 text-base text-text outline-none placeholder:text-text/50"
      />
    </label>
  );
}
