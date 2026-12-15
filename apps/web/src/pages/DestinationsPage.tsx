import { useQuery } from '@apollo/client/react';
import { CatalogueDocument } from '@/graphql/generated';
import { QueryFeedback } from '@/graphql/feedback';
import { cover } from '@/graphql/images';
import { useMemo, useState } from 'react';
import { Container } from '@/components/layout/Container';
import { SectionHeading } from '@/components/layout/SectionHeading';
import { Badge } from '@/components/ui/Badge';
import { SearchBar } from '@/components/ui/SearchBar';
import { CountryCard } from '@/components/travel/CountryCard';
export function DestinationsPage() {
  const [pageError, setPageError] = useState(false);
  const [end, setEnd] = useState(false);
  const result = useQuery(CatalogueDocument, { variables: { offset: 0 } });
  const catalogue = useMemo(() => result.data?.countries ?? [], [result.data]);
  const filters = ['All', ...new Set(catalogue.map((c) => c.continent))];
  const [filter, setFilter] = useState<(typeof filters)[number]>('All');
  const [query, setQuery] = useState('');
  const countries = useMemo(
    () =>
      catalogue.filter((country) => {
        const continentMatches = filter === 'All' || country.continent === filter;
        const searchMatches =
          !query ||
          `${country.name} ${country.continent}`.toLowerCase().includes(query.toLowerCase());
        return continentMatches && searchMatches;
      }),
    [filter, query, catalogue],
  );

  return (
    <Container className="py-10 sm:py-14">
      <Badge>Destination catalogue | Demonstration data</Badge>
      <QueryFeedback {...result} />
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
            region={country.continent + ' | ' + country.verificationStatus}
            image={cover(country)}
            href={`/destinations/${country.slug}`}
          />
        ))}
      </div>
      {pageError && <p role="alert">Could not load more countries. Please try again.</p>}
      {!end && catalogue.length > 0 && catalogue.length % 50 === 0 && (
        <button
          className="p-4"
          disabled={result.loading}
          onClick={() => {
            setPageError(false);
            void result
              .fetchMore({
                variables: { offset: catalogue.length },
                updateQuery: (prev, { fetchMoreResult }) => ({
                  countries: [...prev.countries, ...fetchMoreResult.countries],
                }),
              })
              .then(({ data }) => setEnd(!data?.countries.length))
              .catch(() => setPageError(true));
          }}
        >
          Load more
        </button>
      )}
    </Container>
  );
}
