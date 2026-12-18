import { useEffect, useState } from 'react';
import { useQuery } from '@apollo/client/react';
import { CloudSun, Sunrise, Sunset } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Section, monthName, review } from './Guide';
import {
  LocalWeatherDocument,
  ClimateHistoryDocument,
  type CityDetailQuery,
  type LocalWeatherQuery,
  type ClimateHistoryQuery,
} from '@/graphql/generated';
import calendar from '@/data/seasonalEvents.json';

type Guide = NonNullable<CityDetailQuery['city']>;
type History = NonNullable<ClimateHistoryQuery['climateHistory']>;
type Weather = NonNullable<LocalWeatherQuery['cityWeather']>;
type Format = (c: number) => string;
const months = Array.from({ length: 12 }, (_, i) => i + 1);
const events: Record<string, { months: number[]; event: string; url: string }> = calendar;
export const temperature = (value: number, fahrenheit: boolean) =>
  Math.round(fahrenheit ? value * 1.8 + 32 : value) + '°' + (fahrenheit ? 'F' : 'C');
function Credit({ href }: { href: string }) {
  return (
    <p className="mt-4 text-xs leading-6">
      Weather data by{' '}
      <a className="underline" href={href}>
        Open-Meteo
      </a>{' '}
      ·{' '}
      <a className="underline" href="https://creativecommons.org/licenses/by/4.0/">
        CC BY 4.0
      </a>{' '}
      · Times localized, values rounded or aggregated by GlobeTales. Location data from{' '}
      <a className="underline" href="https://www.geonames.org/">
        GeoNames
      </a>{' '}
      and city records.
    </p>
  );
}
function Conditions({ data, format, failed }: { data: Weather; format: Format; failed: boolean }) {
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 30000);
    return () => clearInterval(timer);
  }, []);
  const local = (value: string) =>
    new Date(value).toLocaleString('en-GB', {
      timeZone: data.timezone,
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  const age = now - Date.parse(data.observedAt);
  const localDay = new Intl.DateTimeFormat('sv-SE', { timeZone: data.timezone }).format(now);
  const stale =
    data.days[0]?.date !== localDay ||
    failed ||
    data.stale ||
    age > 1800000 ||
    now - Date.parse(data.fetchedAt) > 900000;
  const today = data.days[0]!;
  if (age > 7200000) return <p role="alert">Weather expired. Check again for a new forecast.</p>;
  return (
    <>
      {stale && (
        <p role="alert" className="mb-4 rounded-xl bg-amber-100 p-4 font-semibold">
          Outdated weather · These conditions and forecast may have changed.
        </p>
      )}
      <div className="rounded-3xl bg-primary p-6 text-white sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="font-semibold">
              {stale ? 'Last available conditions' : 'Current weather'}
            </h3>
            <p className="my-3 font-heading text-5xl">{format(data.temperature)}</p>
            <p>
              {data.condition} · Feels like {format(data.feelsLike)}
            </p>
          </div>
          <CloudSun aria-hidden size={70} className="text-accent" />
        </div>
        <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-white/30 pt-5 sm:grid-cols-5">
          <div>
            <dt>Low / high</dt>
            <dd>
              {format(today.low)} / {format(today.high)}
            </dd>
          </div>
          <div>
            <dt>Humidity</dt>
            <dd>{data.humidity}%</dd>
          </div>
          <div>
            <dt>Wind</dt>
            <dd>{data.windSpeed} km/h</dd>
          </div>
          <div>
            <dt>
              <Sunrise className="inline" aria-hidden /> Sunrise
            </dt>
            <dd>{today.sunrise}</dd>
          </div>
          <div>
            <dt>
              <Sunset className="inline" aria-hidden /> Sunset
            </dt>
            <dd>{today.sunset}</dd>
          </div>
        </dl>
        <p className="mt-6 text-xs">
          Model time {local(data.observedAt)} · Last updated {local(data.fetchedAt)} ·{' '}
          {data.timezone}
        </p>
      </div>
      <h3 className="mb-4 mt-8 font-heading text-2xl font-bold">Seven-day forecast</h3>
      <ol className="grid gap-2 sm:grid-cols-4 xl:grid-cols-7">
        {data.days.map((d) => (
          <li
            key={d.date}
            className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-primary/10 bg-white p-4 text-sm sm:block"
          >
            <time dateTime={d.date} className="font-semibold">
              {new Date(d.date).toLocaleDateString('en-GB', {
                weekday: 'short',
                month: 'short',
                day: 'numeric',
                timeZone: 'UTC',
              })}
            </time>
            <p className="sm:my-2">
              {format(d.low)} / {format(d.high)}
            </p>
            <span>{d.condition}</span>
          </li>
        ))}
      </ol>
      <Credit href={data.source} />
    </>
  );
}

function Charts({ history, format }: { history: History; format: Format }) {
  const rows = history.months;
  const min = Math.min(...rows.map((r) => r.low)),
    max = Math.max(...rows.map((r) => r.high));
  const width = Math.max(1, max - min);
  const rain = Math.max(1, ...rows.map((r) => r.rainfall));
  return (
    <>
      <p className="mb-4">ERA5 reanalysis · {history.period} · Averages across ten years</p>
      <div className="grid gap-5 lg:grid-cols-2">
        {[false, true].map((wet) => (
          <Card key={String(wet)} className="p-4 sm:p-6">
            <h3 className="mb-4 font-semibold">
              {wet ? 'Average monthly rainfall' : 'Average daily low to high'}
            </h3>
            <ul className="space-y-3">
              {rows.map((r) => (
                <li key={r.month} className="flex items-center gap-3 text-sm tabular-nums">
                  <span className="w-8">{monthName(r.month).slice(0, 3)}</span>
                  <span aria-hidden className="h-3 flex-1 rounded-full bg-background">
                    <span
                      className={'block h-full rounded-full ' + (wet ? 'bg-primary' : 'bg-accent')}
                      style={
                        wet
                          ? { width: (r.rainfall / rain) * 100 + '%' }
                          : {
                              marginLeft: ((r.low - min) / width) * 100 + '%',
                              width: ((r.high - r.low) / width) * 100 + '%',
                            }
                      }
                    />
                  </span>
                  <span className="w-28 text-right">
                    {wet ? r.rainfall + ' mm' : format(r.low) + ' – ' + format(r.high)}
                  </span>
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
      <Credit href={history.source} />
    </>
  );
}

export function rankMonths(rows: History['months'], busy: number[], festival: boolean) {
  const typicalRain = rows.reduce((n, r) => n + r.rainfall, 0) / rows.length;
  return rows
    .map((r) => {
      const exposure = Math.max(0, r.high - 27) + Math.max(0, 10 - r.low);
      const wet = r.rainfall / 40 + (r.rainfall > typicalRain ? 2 : 0);
      const event = busy.includes(r.month);
      return { ...r, event, score: exposure + wet + (event ? (festival ? -8 : 8) : 0) };
    })
    .sort((a, b) => a.score - b.score || a.month - b.month);
}

function Seasons({
  country,
  history,
  city,
  format,
}: {
  country: string;
  history: History | null | undefined;
  city: Guide;
  format: Format;
}) {
  const [festival, setFestival] = useState(false);
  const marker = events[country];
  const picks = history
    ? rankMonths(history.months, marker?.months ?? [], festival).slice(0, 3)
    : [];
  const best = picks[0];
  return (
    <Section id="Seasons" title="Best visiting months">
      {marker && (
        <>
          <p className="mb-4 max-w-3xl">
            <a className="underline" href={marker.url}>
              {marker.event}
            </a>{' '}
            in {marker.months.map(monthName).join(' and ')} may affect crowds, transport and opening
            hours. This is a national calendar signal. Confirm dates and local events in {city.name}{' '}
            before booking.
          </p>
          <div className="mb-4 flex flex-wrap gap-2">
            {['Prefer quieter dates', 'Prioritise the event'].map((label, i) => (
              <button
                key={label}
                aria-pressed={festival === Boolean(i)}
                onClick={() => setFestival(Boolean(i))}
                className="min-h-11 rounded-full border border-primary px-4 text-sm aria-pressed:bg-primary aria-pressed:text-white"
              >
                {label}
              </button>
            ))}
          </div>
        </>
      )}
      <ol className="grid grid-cols-3 gap-2 sm:grid-cols-6">
        {months.map((m) => {
          const pick = picks.find((r) => r.month === m);
          return (
            <li
              key={m}
              className={
                'rounded-xl p-3 text-center text-sm ' +
                (pick ? 'bg-primary text-white' : 'bg-white')
              }
            >
              <strong>{monthName(m).slice(0, 3)}</strong>
              <span className="block text-xs">
                {pick ? 'Top pick' : marker?.months.includes(m) ? 'Event' : '—'}
              </span>
            </li>
          );
        })}
      </ol>
      {best ? (
        <div className="mt-5 max-w-3xl space-y-2">
          <h3 className="font-heading text-2xl font-bold">
            {picks.map((p) => monthName(p.month)).join(' · ')}
          </h3>
          <p>
            For {city.name} in {monthName(best.month)}, plan for historical lows and highs of{' '}
            {format(best.low)} to {format(best.high)} and {best.rainfall} mm of rain.{' '}
            {best.rainfall >= 100 ? 'Keep an indoor alternative for wet days. ' : ''}
            {best.high >= 30 ? 'Leave the hottest hours free for a break. ' : ''}
            {best.low < 8 ? 'Pack layers for cooler mornings. ' : ''}
            {best.event ? 'Allow extra time around the holiday.' : ''}
          </p>
          <p className="text-sm">
            Suggestions weigh local highs and lows, rainfall relative to the city’s annual pattern
            and your event preference. Crowd risk is inferred from holidays. Individual venues and
            live attendance can vary.
          </p>
        </div>
      ) : (
        <p className="mt-4">
          Load historical climate to compare local weather patterns and event timing.
        </p>
      )}
      {city.bestVisitMonths.map((item) => (
        <p className="mt-3 text-sm" key={item.id}>
          {review(item.verificationStatus)} · {monthName(item.month)} · {item.reason}
        </p>
      ))}
      {city.insights
        .filter((x) => x.category === 'season')
        .map((x) => (
          <p className="mt-3" key={x.id}>
            {review(x.verificationStatus)} · {x.body}
          </p>
        ))}
    </Section>
  );
}

export function WeatherGuide({
  countrySlug,
  citySlug,
  city,
}: {
  countrySlug: string;
  citySlug: string;
  city: Guide;
}) {
  const [fahrenheit, setFahrenheit] = useState(false);
  const [show, setShow] = useState(false);
  const format = (value: number) => temperature(value, fahrenheit);
  const variables = { countrySlug, citySlug };
  const weather = useQuery(LocalWeatherDocument, {
    variables,
    fetchPolicy: 'no-cache',
    pollInterval: 600000,
  });
  const climate = useQuery(ClimateHistoryDocument, {
    variables,
    skip: !show,
    fetchPolicy: 'no-cache',
  });
  const history = climate.data?.climateHistory;
  return (
    <>
      <Section id="Weather" title={'Weather in ' + city.name}>
        <div className="mb-5 flex flex-wrap gap-2">
          {['Celsius', 'Fahrenheit'].map((label, i) => (
            <button
              key={label}
              aria-pressed={fahrenheit === Boolean(i)}
              className="min-h-11 rounded-full border border-primary px-5 font-semibold aria-pressed:bg-primary aria-pressed:text-white"
              onClick={() => setFahrenheit(Boolean(i))}
            >
              {label}
            </button>
          ))}
        </div>
        {weather.data?.cityWeather ? (
          <Conditions data={weather.data.cityWeather} failed={!!weather.error} format={format} />
        ) : weather.loading ? (
          <p role="status">Checking local weather…</p>
        ) : (
          <p role="status">
            Live weather and forecast unavailable.{' '}
            <button
              className="underline"
              onClick={() => void weather.refetch().catch(() => undefined)}
            >
              Try weather again
            </button>
          </p>
        )}
      </Section>
      <Section id="Climate" title="Historical climate">
        {!show ? (
          <button
            className="min-h-11 rounded-full bg-primary px-5 text-white"
            onClick={() => setShow(true)}
          >
            Load historical climate
          </button>
        ) : history ? (
          <Charts history={history} format={format} />
        ) : climate.loading ? (
          <p role="status">Calculating monthly averages…</p>
        ) : (
          <p role="status">
            Climate archive unavailable.{' '}
            <button
              className="underline"
              onClick={() => void climate.refetch().catch(() => undefined)}
            >
              Retry archive
            </button>
          </p>
        )}
        {!!city.climates.length && (
          <details className="mt-6">
            <summary className="cursor-pointer">
              Additional catalogue readings · period unavailable
            </summary>
            {city.climates.map((r) => (
              <p className="mt-2" key={r.id}>
                {review(r.verificationStatus)} · {monthName(r.month)} ·{' '}
                {r.averageLowCelsiusTenths == null ? '—' : format(r.averageLowCelsiusTenths / 10)}{' '}
                to{' '}
                {r.averageHighCelsiusTenths == null ? '—' : format(r.averageHighCelsiusTenths / 10)}{' '}
                · {r.rainfallMillimetres == null ? 'Rain unknown' : r.rainfallMillimetres + ' mm'}
              </p>
            ))}
          </details>
        )}
      </Section>
      <Seasons country={countrySlug} history={history} city={city} format={format} />
    </>
  );
}
