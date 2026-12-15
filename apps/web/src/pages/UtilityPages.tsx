import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Container } from '@/components/layout/Container';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { SearchBar } from '@/components/ui/SearchBar';
import { Link } from 'react-router-dom';
import { useQuery } from '@apollo/client/react';
import { LookupDocument } from '@/graphql/generated';
import { QueryFeedback } from '@/graphql/feedback';
export function SearchPage() {
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState(params.get('q') ?? '');
  const term = (params.get('q') ?? '').trim();
  const result = useQuery(LookupDocument, { variables: { query: term }, skip: !term });
  const results = result.data?.search ?? [];
  function submit(value: string) {
    setQuery(value);
    setParams(value ? { q: value } : {});
  }
  return (
    <Container className="py-10 sm:py-14">
      <Badge>Search countries, cities and dishes</Badge>
      <h1 className="mt-5 font-heading text-4xl font-bold">Search GlobeTales</h1>
      <div className="mt-7 max-w-xl">
        <SearchBar value={query} onChange={setQuery} onSubmit={submit} />
      </div>
      <QueryFeedback {...result} />
      <p className="mt-5 text-sm text-text/60">
        {results.length} result{results.length === 1 ? '' : 's'}
      </p>
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {results.map((item) => (
          <Link
            key={[item.kind, item.countrySlug, item.slug].join('/')}
            to={
              item.kind === 'DISH'
                ? '/food/' + item.slug
                : item.kind === 'CITY'
                  ? '/destinations/' + item.countrySlug + '/' + item.slug
                  : '/destinations/' + item.slug
            }
          >
            <Card className="p-5">
              <p className="text-xs">
                {item.kind} | {item.verificationStatus}
              </p>
              <h2 className="font-heading text-2xl">{item.name}</h2>
            </Card>
          </Link>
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
        GlobeTales is being built as a respectful, editorial travel discovery platform. The
        catalogue uses demonstration data. City guides, seasonal stories and budget planning still
        include illustrative content.
      </p>
    </Container>
  );
}
