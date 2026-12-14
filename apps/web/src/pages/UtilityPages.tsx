import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Container } from '@/components/layout/Container';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { SearchBar } from '@/components/ui/SearchBar';
import { CountryCard } from '@/components/travel/CountryCard';
import { mockCountries } from '@/data/mockDestinations';

export function SearchPage() {
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState(params.get('q') ?? '');
  const results = mockCountries.filter((country) => {
    const value = query.toLowerCase();
    return (
      !value ||
      country.name.toLowerCase().includes(value) ||
      country.continent.toLowerCase().includes(value) ||
      country.cities.some((city) => city.name.toLowerCase().includes(value))
    );
  });
  function submit(value: string) {
    setQuery(value);
    setParams(value ? { q: value } : {});
  }
  return (
    <Container className="py-10 sm:py-14">
      <Badge>Local mock search</Badge>
      <h1 className="mt-5 font-heading text-4xl font-bold">Search GlobeTales</h1>
      <div className="mt-7 max-w-xl">
        <SearchBar value={query} onChange={setQuery} onSubmit={submit} />
      </div>
      <p className="mt-5 text-sm text-text/60">
        {results.length} result{results.length === 1 ? '' : 's'}
      </p>
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {results.map((country) => (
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

export function BudgetPlannerPage() {
  const [nights, setNights] = useState(3);
  const [daily, setDaily] = useState(120);
  return (
    <Container className="py-10 sm:py-14">
      <Badge>Mock budget tool</Badge>
      <h1 className="mt-5 font-heading text-4xl font-bold">Accommodation and food planner</h1>
      <p className="mt-3 max-w-2xl leading-7 text-text/65">
        Flights, transport, attractions, visas, insurance and shopping are excluded.
      </p>
      <Card className="mt-8 max-w-xl p-6">
        <label className="block text-sm font-semibold">
          Nights
          <input
            className="mt-2 min-h-11 w-full rounded-lg border border-primary/15 px-3"
            type="number"
            min="1"
            value={nights}
            onChange={(event) => setNights(Math.max(1, Number(event.target.value)))}
          />
        </label>
        <label className="mt-5 block text-sm font-semibold">
          Daily accommodation and food estimate (USD)
          <input
            className="mt-2 min-h-11 w-full rounded-lg border border-primary/15 px-3"
            type="number"
            min="0"
            value={daily}
            onChange={(event) => setDaily(Math.max(0, Number(event.target.value)))}
          />
        </label>
        <div className="mt-6 border-t border-primary/10 pt-5">
          <span className="text-sm text-text/60">Estimated total</span>
          <strong className="mt-1 block text-3xl">${nights * daily}</strong>
          <span className="text-xs text-text/50">Illustrative only</span>
        </div>
      </Card>
    </Container>
  );
}

export function AboutPage() {
  return (
    <Container className="py-10 sm:py-14">
      <Badge>About GlobeTales</Badge>
      <h1 className="mt-5 max-w-3xl font-heading text-4xl font-bold sm:text-5xl">
        Every destination has a story.
      </h1>
      <p className="mt-5 max-w-2xl text-lg leading-8 text-text/70">
        GlobeTales is being built as a respectful, editorial travel discovery platform. Phase 02
        uses clearly labelled mock data so design and navigation can be developed before verified
        sourcing is connected.
      </p>
    </Container>
  );
}
