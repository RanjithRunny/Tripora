import { Search } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { useQuery } from '@apollo/client/react';
import { SuggestDocument, type DiscoveryInput } from '@/graphql/generated';
import { useNavigate } from 'react-router-dom';
function useDebounced(value: string) {
  const [term, setTerm] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => setTerm(value), 300);
    return () => clearTimeout(timer);
  }, [value]);
  return term;
}

export function SearchBar({
  placeholder = 'Search countries or cities',
  value,
  onChange,
  onSubmit,
  filters,
}: {
  filters?: DiscoveryInput;
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  onSubmit?: (value: string) => void;
}) {
  const navigate = useNavigate();
  const [active, setActive] = useState(-1);
  const [open, setOpen] = useState(false);
  const query = useDebounced(value ?? '').trim();
  const enabled = !!onSubmit && open && !!query && query === value?.trim();
  const result = useQuery(SuggestDocument, {
    variables: { input: { ...filters, query, offset: 0, limit: 6 } },
    skip: !enabled,
    fetchPolicy: 'no-cache',
  });
  const options = enabled ? (result.data?.discovery.items ?? []) : [];
  useEffect(() => {
    if (active >= 0)
      document.getElementById('option-' + active)?.scrollIntoView?.({ block: 'nearest' });
  }, [active]);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setOpen(false);
    const choice = options[active];
    if (choice) {
      navigate(choice.path);
      return;
    }
    onSubmit?.(value ?? '');
  }

  return (
    <form
      role="search"
      onSubmit={submit}
      className="relative focus-within:ring-2 focus-within:ring-primary flex min-h-12 w-full items-center gap-3 rounded-full border border-primary/15 bg-white px-4 shadow-sm"
    >
      <Search aria-hidden="true" className="size-5 shrink-0 text-primary/70" />
      <label className="sr-only" htmlFor="destination-search">
        Search destinations
      </label>
      <input
        id="destination-search"
        type="search"
        value={value}
        maxLength={80}
        autoComplete="off"
        {...(onSubmit
          ? {
              role: 'combobox',
              'aria-autocomplete': 'list' as const,
              'aria-controls': 'suggestions',
              'aria-expanded': !!options.length,
              'aria-activedescendant': options[active] ? 'option-' + active : undefined,
            }
          : {})}
        onFocus={() => setOpen(true)}
        onBlur={() => {
          setOpen(false);
          setActive(-1);
        }}
        onKeyDown={(e) => {
          if (e.key === 'Escape') {
            e.preventDefault();
            setOpen(false);
            setActive(-1);
          }
          if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            e.preventDefault();
            setOpen(true);
            if (options.length)
              setActive((i) =>
                e.key === 'ArrowDown'
                  ? (i + 1) % options.length
                  : i <= 0
                    ? options.length - 1
                    : i - 1,
              );
          }
        }}
        onChange={(event) => {
          setOpen(true);
          setActive(-1);
          onChange?.(event.target.value);
        }}
        placeholder={placeholder}
        className="min-w-0 flex-1 border-0 bg-transparent py-3 text-base text-text outline-none placeholder:text-text/50"
      />
      {onSubmit && (
        <ul
          id="suggestions"
          role="listbox"
          aria-label="Suggestions"
          hidden={!options.length}
          className={
            'absolute inset-x-0 z-30 max-h-60 overflow-auto rounded-2xl bg-white p-2 text-text shadow-xl ' +
            (filters ? 'top-full mt-2' : 'bottom-full mb-2')
          }
        >
          {options.map((o, i) => (
            <li
              key={o.path}
              role="option"
              id={'option-' + i}
              aria-selected={i === active}
              className="cursor-pointer rounded-xl p-3 hover:bg-primary/10 aria-selected:bg-primary/15"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => {
                setOpen(false);
                navigate(o.path);
              }}
            >
              {o.name}{' '}
              <small>
                {o.kind} {o.location}
              </small>
            </li>
          ))}
        </ul>
      )}
    </form>
  );
}
