import { useMemo, useState } from 'react';
import { Container } from '@/components/layout/Container';
import { SectionHeading } from '@/components/layout/SectionHeading';
import { Badge } from '@/components/ui/Badge';
import { SearchBar } from '@/components/ui/SearchBar';
import { CountryCard } from '@/components/travel/CountryCard';
import { mockCountries, type Continent } from '@/data/mockDestinations';

const filters: Array<'All' | Continent> = ['All', 'Asia', 'Europe', 'North America', 'Oceania'];

export function DestinationsPage() {
  const [filter, setFilter] = useState<(typeof filters)[number]>('All');
  const [query, setQuery] = useState('');
  const countries = useMemo(
    () =>
      mockCountries.filter((country) => {
        const continentMatches = filter === 'All' || country.continent === filter;
        const searchMatches =
          !query ||
          `${country.name} ${country.continent}`.toLowerCase().includes(query.toLowerCase());
        return continentMatches && searchMatches;
      }),
    [filter, query],
  );

  return (
    <Container className="py-10 sm:py-14">
      <Badge>Mock destination catalogue</Badge>
      <SectionHeading className="mt-5">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">Destinations</p>
        <h1 className="font-heading text-4xl font-bold sm:text-5xl">Explore the world</h1>
      </SectionHeading>
      <div className="mt-7 max-w-xl">
        <SearchBar value={query} onChange={setQuery} placeholder="Search countries" />
      </div>
      <div className="mt-7 flex gap-2 overflow-x-auto pb-2">
        {filters.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={filter === item}
            onClick={() => setFilter(item)}
            className="min-h-11 shrink-0 rounded-full border border-primary/15 px-5 text-sm font-semibold data-[active=true]:bg-primary data-[active=true]:text-white"
            data-active={filter === item}
          >
            {item}
          </button>
        ))}
      </div>
      <p className="mt-3 text-sm text-text/60" aria-live="polite">
        {countries.length} countries
      </p>
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {countries.map((country) => (
          <CountryCard
            key={country.slug}
            name={country.name}
            region={country.continent}
            image={country.image}
            href={`/destinations/${country.slug}`}
          />
        ))}
      </div>
    </Container>
  );
}
