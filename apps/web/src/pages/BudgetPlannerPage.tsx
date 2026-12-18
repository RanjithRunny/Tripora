import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useQuery } from '@apollo/client/react';
import { Container } from '@/components/layout/Container';
import { Card } from '@/components/ui/Card';
import {
  PlannerCitiesDocument,
  PlannerExchangeDocument,
  type PlannerBudgetFragment,
} from '@/graphql/generated';
import {
  calculate,
  scenario,
  styles,
  parseAmount,
  convert,
  amountInput,
  type Range,
  type Rates,
  type Style,
} from '@/lib/budget';

const field =
  'mt-1 block min-h-11 w-full min-w-0 rounded-xl border border-primary/20 bg-white px-3 text-base font-medium text-primary focus:outline-2 focus:outline-primary';
const fields = [
  ['accommodationMinMinor', 'Minimum room rate'],
  ['accommodationMaxMinor', 'Maximum room rate'],
  ['foodMinMinor', 'Minimum food rate'],
  ['foodMaxMinor', 'Maximum food rate'],
] as const;
const counts = [
  ['travellers', 'Travellers'],
  ['rooms', 'Rooms'],
  ['days', 'Days'],
  ['nights', 'Nights'],
] as const;
const baseCodes = [
  'USD',
  'EUR',
  'GBP',
  'INR',
  'JPY',
  'AED',
  'AUD',
  'CAD',
  'CHF',
  'CNY',
  'KWD',
  'MYR',
  'NZD',
  'SGD',
];
function current(b: PlannerBudgetFragment) {
  const today = new Date().toISOString().slice(0, 10);
  return (
    (!b.effectiveFrom || b.effectiveFrom.slice(0, 10) <= today) &&
    (!b.validUntil || b.validUntil.slice(0, 10) >= today)
  );
}
function rangeText([a, b]: Range, code: string) {
  const fmt = new Intl.NumberFormat('en-GB', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });
  function format(n: number) {
    const [whole, part] = amountInput(n, code).split('.');
    return fmt.format(BigInt(whole!)) + (part ? '.' + part : '');
  }
  return code + ' ' + format(a) + (a === b ? '' : ' – ' + format(b));
}
export function BudgetPlannerPage() {
  const [params] = useSearchParams();
  const cities = useQuery(PlannerCitiesDocument);
  const fx = useQuery(PlannerExchangeDocument, { fetchPolicy: 'no-cache', pollInterval: 3600000 });
  const snapshot = fx.data?.exchangeRates;
  const quotes: Record<string, number> = Object.fromEntries(
    (snapshot?.rates ?? []).map((r) => [r.quote, r.rate]),
  );
  const codes = [
    ...new Set([
      ...baseCodes,
      ...Object.keys(quotes),
      ...(cities.data?.countries.map((c) => c.currencyCode) ?? []),
    ]),
  ].sort();
  const options = codes.map((c) => <option key={c}>{c}</option>);
  const catalogue = (cities.data?.countries ?? []).flatMap((country) =>
    country.cities.map((city) => ({
      key: country.slug + '/' + city.slug,
      name: city.name,
      country: country.name,
      code: country.currencyCode,
    })),
  );
  const available = (cities.data?.budgetCities ?? [])
    .map((c) => ({
      name: c.name,
      key: c.country.slug + '/' + c.slug,
      country: c.country.name,
      budget: c.budgets.find((b) => b.currencyCode === c.country.currencyCode && current(b)),
    }))
    .filter((r) => r.budget !== undefined);
  const [choice, setChoice] = useState<string | null>(params.get('city'));
  const selected = choice ?? available[0]?.key ?? '';
  const place = catalogue.find((c) => c.key === selected);
  const record = available.find((c) => c.key === selected)?.budget;
  const [custom, setCustom] = useState('');
  const local = custom || record?.currencyCode || place?.code || 'USD';
  const [display, setDisplay] = useState('');
  const requested = display || local;
  const supported = (c: string) => c === 'EUR' || Boolean(quotes[c]);
  const currency =
    requested === local || (supported(local) && supported(requested)) ? requested : local;
  const [style, setStyle] = useState<Style>('Comfortable');
  const [trip, setTrip] = useState({ travellers: '2', rooms: '1', days: '4', nights: '3' });
  const [edits, setEdits] = useState<Partial<Record<keyof Rates, string>>>({});
  const manual = Object.keys(edits).length > 0;
  const preset = record && record.currencyCode === local ? scenario(record, style) : null;
  const input = (k: keyof Rates) => edits[k] ?? (preset ? amountInput(preset[k], local) : '');
  function choose(key: string) {
    setChoice(key);
    setCustom('');
    setEdits({});
  }
  function estimate(rates: Rates, code: string, target: string) {
    if (counts.some(([k]) => !/^\d+$/.test(trip[k])))
      throw new Error('Use whole numbers in every trip field.');
    return calculate(
      rates,
      {
        travellers: Number(trip.travellers),
        rooms: Number(trip.rooms),
        days: Number(trip.days),
        nights: Number(trip.nights),
      },
      (n) => convert(n, code, target, quotes),
    );
  }
  let result: ReturnType<typeof calculate> | undefined;
  let error = '';
  try {
    const rates = {} as Rates;
    for (const [key] of fields)
      rates[key] =
        trip.nights === '0' && key.startsWith('accommodation') && !input(key)
          ? 0
          : parseAmount(input(key), local);
    result = estimate(rates, local, currency);
  } catch (e) {
    error = e instanceof Error ? e.message : 'Check your inputs.';
  }
  const comparisons = available
    .map((row) => {
      const b = row.budget!;
      const code =
        b.currencyCode === currency || (supported(b.currencyCode) && supported(currency))
          ? currency
          : b.currencyCode;
      try {
        return { ...row, code, total: estimate(scenario(b, style), b.currencyCode, code).total };
      } catch {
        return null;
      }
    })
    .filter((r) => r !== null);
  const countries = [...new Set(comparisons.map((c) => c.country))];
  const share = result && result.total[1] ? (100 * result.lodging[1]) / result.total[1] : 0;
  return (
    <Container className="max-w-6xl py-10 lg:py-16">
      <p className="text-xs font-bold uppercase tracking-[.2em] text-primary">Trip planning</p>
      <h1 className="my-3 font-heading text-4xl font-bold sm:text-5xl">Travel budget planner</h1>
      <p className="max-w-2xl text-text/75">
        Estimate accommodation and food only. Flights, transport, attractions, insurance, visas and
        shopping are excluded.
      </p>
      {cities.error && (
        <p role="alert">
          City estimates are unavailable. Enter your own rates or{' '}
          <button
            className="underline"
            onClick={() => void cities.refetch().catch(() => undefined)}
          >
            retry
          </button>
          .
        </p>
      )}
      <div className="mt-8 grid items-start gap-6 lg:grid-cols-[1.25fr_1fr]">
        <Card className="min-w-0 space-y-6 p-5 text-sm font-semibold sm:p-7">
          <label className="block">
            Destination
            <select className={field} value={selected} onChange={(e) => choose(e.target.value)}>
              <option value="">Custom trip</option>
              {cities.data?.countries.map((country) => (
                <optgroup key={country.id} label={country.name}>
                  {catalogue
                    .filter((c) => c.country === country.name)
                    .map((c) => (
                      <option key={c.key} value={c.key}>
                        {c.name}
                        {available.some((a) => a.key === c.key) ? '' : ' · manual'}
                      </option>
                    ))}
                </optgroup>
              ))}
            </select>
          </label>
          <fieldset>
            <legend className="mb-2">Travel style</legend>
            <div className="flex flex-wrap gap-1 rounded-2xl bg-background p-1">
              {styles.map((s) => (
                <button
                  key={s}
                  aria-pressed={s === style}
                  className="min-h-11 grow rounded-xl px-2 aria-pressed:bg-primary aria-pressed:text-white"
                  onClick={() => {
                    if (style !== s) {
                      setStyle(s);
                      setEdits({});
                    }
                  }}
                >
                  {s}
                </button>
              ))}
            </div>
            <p className="mt-2 font-normal text-text/70">
              Illustrative scenarios use 70%, 100% or 200% of the base rates. Changing style resets
              edits.
            </p>
          </fieldset>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {counts.map(([k, label]) => (
              <label key={k}>
                {label}
                <input
                  className={field}
                  type="number"
                  min={k === 'days' || k === 'travellers' ? 1 : 0}
                  value={trip[k]}
                  onChange={(e) => setTrip({ ...trip, [k]: e.target.value })}
                />
              </label>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-3">
            <label>
              Local currency
              <select
                className={field}
                value={local}
                onChange={(e) => {
                  setChoice(selected);
                  setCustom(e.target.value);
                  setEdits({});
                }}
              >
                {options}
              </select>
            </label>
            <label>
              Display currency
              <select
                className={field}
                value={display}
                onChange={(e) => setDisplay(e.target.value)}
              >
                <option value="">Local ({local})</option>
                {options}
              </select>
            </label>
          </div>
          <div>
            <div className="flex justify-between gap-3">
              <h2 className="text-lg">Rates in {local}</h2>
              {manual && (
                <button className="underline" onClick={() => setEdits({})}>
                  Reset rates
                </button>
              )}
            </div>
            <p className="mt-1 font-normal">
              {cities.loading
                ? 'Loading city estimates…'
                : preset
                  ? (record?.methodology ?? 'City estimates')
                  : 'No current preset for this selection. Enter your own rates.'}
            </p>
            {record && preset && (
              <p className="mt-1 text-xs">
                {record.verificationStatus === 'DEMONSTRATION'
                  ? 'Demonstration data · Unverified'
                  : 'Estimate'}{' '}
                {record.source?.url.startsWith('https://') && (
                  <a className="underline" href={record.source.url}>
                    {record.source.title}
                  </a>
                )}{' '}
                {record.verifiedAt && 'Reviewed ' + record.verifiedAt.slice(0, 10)}{' '}
                {record.validUntil
                  ? 'Valid through ' + record.validUntil.slice(0, 10)
                  : ' · Validity unknown'}
              </p>
            )}
            {['Per room per night', 'Per traveller per day'].map((caption, i) => (
              <fieldset className="mt-5" key={caption}>
                <legend className="mb-2 text-xs uppercase tracking-wider text-primary">
                  {caption}
                </legend>
                <div className="grid grid-cols-2 gap-3">
                  {fields.slice(i * 2, i * 2 + 2).map(([k, label]) => (
                    <label key={k}>
                      {label}
                      <input
                        className={field}
                        inputMode="decimal"
                        placeholder="Enter rate"
                        value={input(k)}
                        onChange={(e) => {
                          setChoice(selected);
                          setEdits({ ...edits, [k]: e.target.value });
                        }}
                      />
                    </label>
                  ))}
                </div>
              </fieldset>
            ))}
          </div>
        </Card>
        <aside className="min-w-0 rounded-3xl bg-primary p-6 text-white sm:p-8 lg:sticky lg:top-24">
          <p className="text-sm text-white/80">
            {place?.name ?? 'Custom trip'} · {style}
            {manual ? ' · Edited' : ''}
          </p>
          <div aria-live="polite" className="mt-6 break-words">
            {result ? (
              <>
                <h2 className="text-sm font-semibold">Estimated group total</h2>
                <p className="mt-2 font-heading text-3xl font-bold">
                  {rangeText(result.total, currency)}
                </p>
                <p className="mt-3 text-sm">{rangeText(result.person, currency)} per person</p>
                <div
                  className="mb-5 mt-8 flex h-3 overflow-hidden rounded-full bg-secondary"
                  aria-hidden
                >
                  <div className="bg-accent" style={{ width: share + '%' }} />
                </div>
                {(
                  [
                    ['Accommodation', result.lodging, 'bg-accent'],
                    ['Food', result.food, 'bg-secondary'],
                  ] as const
                ).map(([label, values, color]) => (
                  <div className="mb-3 flex flex-wrap justify-between gap-2 text-sm" key={label}>
                    <span>
                      <span className={'mr-2 inline-block size-3 rounded-full ' + color} />
                      {label}
                    </span>
                    <strong>{rangeText(values, currency)}</strong>
                  </div>
                ))}
                <p className="text-xs text-white/75">
                  The bar shows the split at the upper estimate.
                </p>
              </>
            ) : (
              <p>{error}</p>
            )}
          </div>
          <div className="mt-6 space-y-2 border-t border-white/25 pt-5 text-sm">
            <p>Planning estimate only. Booking prices may differ.</p>
            {currency !== requested && (
              <p role="status">
                Conversion unavailable. Showing {local} instead of {requested}.
              </p>
            )}
            {snapshot ? (
              <p>
                {snapshot.stale ? 'Cached rates · last refresh failed. ' : ''}
                {snapshot.provider} · Retrieved{' '}
                {new Date(snapshot.fetchedAt).toLocaleString('en-GB')}.{' '}
                {currency !== local &&
                  snapshot.rates
                    .filter((r) => [local, currency].includes(r.quote))
                    .map((r) => r.quote + ' on ' + r.date)
                    .join(', ')}
              </p>
            ) : (
              <p>
                {fx.loading
                  ? 'Checking exchange rates…'
                  : 'Exchange rates unavailable. Comparisons use local currencies.'}
              </p>
            )}
            {(!snapshot || snapshot.stale) && !fx.loading && (
              <button
                className="underline"
                onClick={() => void fx.refetch().catch(() => undefined)}
              >
                Retry conversion
              </button>
            )}
          </div>
        </aside>
      </div>
      <section className="mt-12">
        <h2 className="font-heading text-3xl font-bold">Compare destinations</h2>
        <p className="my-3 text-sm">
          Group estimates use your trip counts and {style.toLowerCase()} presets, excluding manual
          edits. Country ranges span the listed cities only. Missing conversions stay in local
          currency.
        </p>
        {!countries.length && (
          <p>No comparisons available. Check your trip counts and city data.</p>
        )}
        <div className="grid gap-5 md:grid-cols-2">
          {countries.map((country) => {
            const rows = comparisons.filter((r) => r.country === country);
            const code = rows[0]!.code;
            return (
              <Card key={country} className="min-w-0 break-words p-5">
                <h3 className="font-heading text-xl font-bold">{country}</h3>
                {rows.every((r) => r.code === code) && (
                  <p className="mb-3 font-semibold text-primary">
                    {rangeText(
                      [
                        Math.min(...rows.map((r) => r.total[0])),
                        Math.max(...rows.map((r) => r.total[1])),
                      ],
                      code,
                    )}
                  </p>
                )}
                {rows.map((r) => (
                  <button
                    key={r.key}
                    className="flex min-h-12 w-full flex-wrap items-center justify-between gap-2 border-t border-primary/15 py-3 text-left text-sm"
                    onClick={() => {
                      choose(r.key);
                      window.scrollTo(0, 0);
                    }}
                  >
                    <span className="underline">
                      {r.name} ·{' '}
                      {r.budget?.verificationStatus === 'DEMONSTRATION' ? 'Demo' : 'Estimate'}
                    </span>
                    {rangeText(r.total, r.code)}
                  </button>
                ))}
              </Card>
            );
          })}
        </div>
      </section>
    </Container>
  );
}
