import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@apollo/client/react';
import { CityDetailDocument, ClimateHistoryDocument } from '@/graphql/generated';
import { QueryFeedback } from '@/graphql/feedback';
import { Budget } from '@/pages/CityPage';
import { monthName } from './Guide';
import { rankMonths } from './WeatherGuide';

export function Comparison({ path, remove }: { path: string; remove: () => void }) {
  const [, , countrySlug = '', citySlug = ''] = path.split('/');
  const [load, setLoad] = useState(false);
  const variables = { countrySlug, citySlug };
  const result = useQuery(CityDetailDocument, { variables });
  const climate = useQuery(ClimateHistoryDocument, {
    variables,
    skip: !load,
    fetchPolicy: 'no-cache',
  });
  const city = result.data?.city;
  const history = climate.data?.climateHistory;
  const best = city?.bestVisitMonths.map((m) => m.month) ?? [];
  const months = best.length
    ? best
    : history
      ? rankMonths(history.months, [], false)
          .slice(0, 3)
          .map((m) => m.month)
      : [];
  const samples =
    city?.climates.filter(
      (m) => m.averageLowCelsiusTenths != null && m.averageHighCelsiusTenths != null,
    ) ?? [];
  const spots = city?.attractions.filter((t) => t.name !== 'Demonstration landmark') ?? [];
  function fallback(good: boolean) {
    if (city?.verificationStatus !== 'DEMONSTRATION' || !spots.length) return 'No published notes';
    if (good)
      return (
        'Sample plan: ' +
        (spots.length > 1
          ? 'Choose among ' + spots.length + ' listed stops.'
          : 'Use ' + spots[0]!.name + ' as a starting point for a short visit.')
      );
    return (
      'Sample limitation: ' +
      (spots.length === 1
        ? 'The guide offers no alternative if this stop closes.'
        : !best.length
          ? 'No catalogue months are available for timing this trip.'
          : 'Allow extra time between stops. Transfer costs are excluded from the estimate.')
    );
  }
  return (
    <article className="min-w-0 space-y-4 rounded-2xl border border-primary/15 bg-white p-4 [overflow-wrap:anywhere] [&_h4]:font-semibold">
      <button onClick={remove} className="underline">
        Remove {city?.name ?? citySlug}
      </button>
      <QueryFeedback {...result} />
      {!result.loading && !city && <p>City unavailable</p>}
      {city && (
        <>
          <h3 className="font-heading text-3xl">
            <Link to={path}>{city.name}</Link>
          </h3>
          <p>
            {city.country.name} / {city.verificationStatus}
          </p>
          <div className="[&_.grid]:grid-cols-1">
            <Budget budget={city.budgets[0]} />
          </div>
          <div>
            <h4>Best visiting months</h4>
            {months.map(monthName).join(', ') || 'No catalogue recommendation'}
            {!best.length && history && ' (climate estimate)'}
          </div>
          <div>
            <h4>Historical climate</h4>
            {!load && (
              <button className="underline" onClick={() => setLoad(true)}>
                Load ten-year averages for {city.name}
              </button>
            )}
            {load && <QueryFeedback {...climate} />}
            {load && !climate.loading && !history && <p>Historical records unavailable.</p>}
            {history ? (
              <>
                <p>Low to high, rain / {history.period}</p>
                {history.months.map((m) => (
                  <p key={m.month}>
                    {monthName(m.month)}: {m.low} to {m.high} C, {m.rainfall} mm
                  </p>
                ))}
                <a href={history.source} className="underline">
                  Open-Meteo
                </a>{' '}
                / aggregated under{' '}
                <a className="underline" href="https://creativecommons.org/licenses/by/4.0/">
                  CC BY 4.0
                </a>
              </>
            ) : (
              samples.length > 0 && (
                <>
                  <p>Catalogue samples, separate from history</p>
                  {samples.map((m) => (
                    <p key={m.month}>
                      {monthName(m.month)}: {m.averageLowCelsiusTenths! / 10} to{' '}
                      {m.averageHighCelsiusTenths! / 10} C ({m.verificationStatus})
                    </p>
                  ))}
                </>
              )
            )}
          </div>
          <div>
            <h4>Local cuisine</h4>
            {city.dishes
              .slice(0, 4)
              .map((d) => d.dish.name)
              .join(', ') || 'Unavailable'}
          </div>
          <div>
            <h4>Attractions</h4>
            {city.attractions
              .filter((t) => t.name !== 'Demonstration landmark')
              .slice(0, 4)
              .map((t) => t.name)
              .join(', ') || 'Unavailable'}
          </div>
          {[true, false].map((good) => (
            <div key={String(good)}>
              <h4>{good ? 'Advantages' : 'Disadvantages'}</h4>
              {city.insights
                .filter(
                  (i) =>
                    i.advantage === good &&
                    i.category !== 'tip' &&
                    !i.body.startsWith('Replace with'),
                )
                .map((i) => i.title + ' - ' + i.body + ' (' + i.verificationStatus + ')')
                .join(' / ') || fallback(good)}
            </div>
          ))}
        </>
      )}
    </article>
  );
}
