import { DestinationImage } from '@/components/travel/ResponsiveImage';
import { illustration } from '@/graphql/images';
import { useState, useEffect, useRef } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useQuery } from '@apollo/client/react';
import { DiscoverDocument, FiltersDocument, type DiscoveryInput } from '@/graphql/generated';
import { Container } from '@/components/layout/Container';
import { SearchBar } from '@/components/ui/SearchBar';
import { QueryFeedback } from '@/graphql/feedback';
import { Comparison } from '@/components/destination/Comparison';
import { DestinationMap } from '@/components/destination/DestinationMap';
import { monthName } from '@/components/destination/Guide';
import { styles } from '@/lib/budget';

const storage = 'globetales.favourites.v1';
const kinds = ['CITY', 'COUNTRY', 'DISH', 'ATTRACTION'] as const;
const diets = ['VEGAN', 'VEGETARIAN', 'HALAL'] as const;
const sorts = ['EDITORIAL', 'NAME', 'BUDGET'] as const;
const labels = {
  CITY: 'Cities',
  COUNTRY: 'Countries',
  DISH: 'Dishes',
  ATTRACTION: 'Attractions',
  EDITORIAL: 'Editorial recommendation',
  NAME: 'Name',
  BUDGET: 'Estimated budget',
};
const button =
  'min-h-11 rounded-full border border-primary/25 px-4 text-sm font-semibold hover:bg-primary/10 aria-pressed:bg-primary aria-pressed:text-white disabled:opacity-50';
const control =
  'mt-1 block min-h-11 w-full rounded-xl border border-primary/20 bg-white px-3 text-base font-normal';
const limit = 12;
function readSaved() {
  try {
    const list: unknown = JSON.parse(localStorage.getItem(storage) ?? '[]');
    if (Array.isArray(list))
      return list.filter((s): s is string => typeof s === 'string' && s.length < 400).slice(0, 500);
  } catch {
    /* Storage may be blocked. */
  }
  return [] as string[];
}
export function SearchPage() {
  const [params, set] = useSearchParams();
  const get = (key: string) => params.get(key) ?? '';
  const urlQuery = get('q');
  const [query, setQuery] = useState(urlQuery);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => {
    setQuery(urlQuery);
    return () => clearTimeout(timer.current);
  }, [urlQuery]);
  const [saved, save] = useState(readSaved);
  const [notice, message] = useState('');
  const onlySaved = get('saved') === '1';
  const compare = [
    ...new Set(
      get('compare')
        .split(',')
        .filter((p) => /^\/destinations\/[a-z0-9-]+\/[a-z0-9-]+$/.test(p)),
    ),
  ].slice(0, 3);
  const page = Math.max(1, Math.min(834, Math.floor(Number(get('page')) || 1)));
  const sort = sorts.find((v) => v === get('sort')) ?? 'EDITORIAL';
  const priced = sort === 'BUDGET' || !!get('maximum');
  const kind = kinds.find((v) => v === get('kind'));
  const style = styles.find((v) => v === get('style'));
  const diet = diets.find((v) => v === get('diet'));
  const input: DiscoveryInput = {
    query: urlQuery.trim(),
    sort,
    offset: (page - 1) * limit,
    limit,
    ...(kind && { kind }),
    ...(style && { style }),
    ...(diet && { diet }),
    ...(get('country') && { country: get('country') }),
    ...(get('continent') && { continent: get('continent') }),
    ...(get('month') && { month: Number(get('month')) }),
    ...((get('currency') || priced) && { currency: get('currency') || 'JPY' }),
    ...(get('maximum') && { maximum: Number(get('maximum')) }),
    ...(onlySaved && { saved }),
  };
  const result = useQuery(DiscoverDocument, { variables: { input }, fetchPolicy: 'no-cache' });
  const filters = useQuery(FiltersDocument);
  const countries = filters.data?.countries ?? [];
  const data = result.data?.discovery;
  const update = (key: string, value: string, replace = false) => {
    clearTimeout(timer.current);
    const next = new URLSearchParams(params);
    if (key !== 'page' && key !== 'compare') next.delete('page');
    if (key === 'continent') next.delete('country');
    if (key !== 'q' && query !== urlQuery) {
      next.set('q', query);
      next.delete('page');
    }
    if (value) next.set(key, value);
    else next.delete(key);
    set(next, { replace });
  };
  function toggle(path: string) {
    const next = saved.includes(path) ? saved.filter((v) => v !== path) : [...saved, path];
    if (next.length > 500) {
      message('Remove a favourite before adding another.');
      return;
    }
    save(next);
    if (onlySaved && page > 1) update('page', '');
    try {
      localStorage.setItem(storage, JSON.stringify(next));
      message('');
    } catch {
      message('Storage unavailable. Favourites will last until you leave this page.');
    }
  }
  function select(
    key: string,
    label: string,
    values: readonly string[],
    display: (v: string) => string = (v) => v,
    empty = 'Any',
  ) {
    return (
      <label>
        {label}
        <select
          className={control}
          value={key === 'currency' ? (input.currency ?? '') : key === 'sort' ? sort : get(key)}
          onChange={(e) => update(key, e.target.value)}
        >
          {empty && <option value="">{empty}</option>}
          {values.map((v) => (
            <option value={v} key={v}>
              {display(v)}
            </option>
          ))}
        </select>
      </label>
    );
  }
  return (
    <Container className="py-10">
      <p className="text-sm font-semibold uppercase tracking-widest text-primary">
        Destination discovery
      </p>
      <h1 className="my-4 font-heading text-4xl font-bold sm:text-5xl">Search GlobeTales</h1>
      <div className="max-w-2xl">
        <SearchBar
          value={query}
          filters={input}
          placeholder="Countries, cities, dishes or attractions"
          onChange={(v) => {
            setQuery(v);
            clearTimeout(timer.current);
            timer.current = window.setTimeout(() => update('q', v, true), 300);
          }}
          onSubmit={(v) => update('q', v)}
        />
      </div>
      <div className="my-6 rounded-3xl bg-primary/5 p-5">
        <div className="grid gap-4 text-sm font-semibold sm:grid-cols-2 lg:grid-cols-4">
          {select('kind', 'Category', kinds, (v) => labels[v as keyof typeof labels])}
          {select('continent', 'Continent', [...new Set(countries.map((c) => c.continent))])}
          {select(
            'country',
            'Country',
            countries
              .filter((c) => !input.continent || c.continent === input.continent)
              .map((c) => c.slug),
            (v) => countries.find((c) => c.slug === v)?.name ?? v,
          )}
          {select(
            'month',
            'Best visiting month',
            Array.from({ length: 12 }, (_, i) => String(i + 1)),
            (v) => monthName(Number(v)),
          )}
          {select('style', 'Travel style', styles)}
          {select(
            'currency',
            'Budget currency',
            [...new Set(countries.map((c) => c.currencyCode))].sort(),
            (v) => v,
            priced ? '' : 'Any',
          )}
          <label>
            Max daily estimate
            <input
              type="number"
              min="0"
              max="1000000000"
              step="any"
              className={control}
              placeholder="No limit"
              value={get('maximum')}
              onChange={(e) => update('maximum', e.target.value, true)}
            />
          </label>
          {select('diet', 'Verified dietary preference', diets)}
        </div>
        <p className="mt-4 text-sm">
          Demo catalogue. Daily estimates start at one room plus meals for one person. Style scales
          the estimate. Budget filters require a current estimate in the selected currency. Months
          use catalogue recommendations. Dietary matches require reviewed evidence.
        </p>
        <div className="mt-4 flex flex-wrap items-end gap-3">
          {select('sort', 'Sort by', sorts, (v) => labels[v as keyof typeof labels], '')}
          <button
            className={button}
            aria-pressed={onlySaved}
            onClick={() => update('saved', onlySaved ? '' : '1')}
          >
            Favourites ({saved.length})
          </button>
          <button
            className={button}
            onClick={() => {
              clearTimeout(timer.current);
              setQuery('');
              set(compare.length ? { compare: compare.join(',') } : {});
            }}
          >
            Clear filters
          </button>
        </div>
      </div>
      {notice && <p role="status">{notice}</p>}
      {compare.length > 0 && (
        <section className="mb-6">
          <h2 className="mb-3 font-heading text-3xl">Compare cities ({compare.length}/3)</h2>
          <p className="mb-3">
            Base room and meal ranges in local currency. Add up to three cities from the results.
          </p>
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {compare.map((path) => (
              <Comparison
                key={path}
                path={path}
                remove={() => update('compare', compare.filter((v) => v !== path).join(','))}
              />
            ))}
          </div>
        </section>
      )}
      <QueryFeedback {...filters} />
      <QueryFeedback {...result} />
      {data && (
        <>
          <DestinationMap points={data.points} />
          <p role="status">
            {data.total} result{data.total === 1 ? '' : 's'}
          </p>
          {!data.items.length && (
            <p className="my-6">
              {input.diet
                ? 'No verified dietary matches. Unreviewed dishes are excluded.'
                : onlySaved
                  ? 'No favourites match this view.'
                  : 'No matches on this page. Try clearing the filters.'}
            </p>
          )}
          <ul className="my-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {data.items.map((i) => {
              const art =
                i.kind === 'COUNTRY' || i.kind === 'CITY'
                  ? illustration(i.path.slice('/destinations/'.length))
                  : undefined;
              return (
                <li
                  className="flex flex-col overflow-hidden rounded-2xl border border-primary/15 bg-white p-5 shadow-sm"
                  key={i.path}
                >
                  {art && (
                    <div className="-mx-5 -mt-5 mb-4">
                      <DestinationImage
                        src={art.src}
                        className="aspect-[2/1] w-full object-cover"
                      />
                    </div>
                  )}
                  <p className="text-xs font-semibold tracking-wider text-primary">
                    {labels[i.kind]} / {i.verificationStatus}
                  </p>
                  <h2 className="my-2 font-heading text-2xl">
                    <Link className="hover:underline" to={i.path}>
                      {i.name}
                    </Link>
                  </h2>
                  <p>{i.location}</p>
                  {i.daily != null && (
                    <p>
                      {i.kind === 'CITY' ? 'From' : 'City stay from'} {i.currency}{' '}
                      {i.daily.toLocaleString('en')} / day
                    </p>
                  )}
                  <div className="mt-auto flex flex-wrap gap-2 pt-4">
                    <button
                      className={button}
                      aria-pressed={saved.includes(i.path)}
                      aria-label={'Favourite ' + i.name}
                      onClick={() => toggle(i.path)}
                    >
                      {saved.includes(i.path) ? 'Saved' : 'Save'}
                    </button>
                    {i.kind === 'CITY' && (
                      <button
                        className={button}
                        aria-label={'Compare ' + i.name}
                        aria-pressed={compare.includes(i.path)}
                        disabled={compare.length >= 3 && !compare.includes(i.path)}
                        onClick={() =>
                          update(
                            'compare',
                            (compare.includes(i.path)
                              ? compare.filter((v) => v !== i.path)
                              : [...compare, i.path]
                            ).join(','),
                          )
                        }
                      >
                        Compare
                      </button>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
          <nav aria-label="Result pages" className="flex flex-wrap items-center gap-3">
            <button
              className={button}
              disabled={page === 1}
              onClick={() => update('page', String(page - 1))}
            >
              Previous
            </button>
            <span>
              Page {page} of {Math.max(page, Math.ceil(data.total / limit))}
            </span>
            <button
              className={button}
              disabled={page * limit >= data.total}
              onClick={() => update('page', String(page + 1))}
            >
              Next
            </button>
          </nav>
        </>
      )}
    </Container>
  );
}
