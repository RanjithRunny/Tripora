import { useQuery } from '@apollo/client/react';
import { Link, useParams } from 'react-router-dom';
import { CloudSun, BedDouble, Utensils } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import {
  Dishes,
  GuideState,
  Hero,
  Related,
  Section,
  review,
  monthName,
} from '@/components/destination/Guide';
import { Gallery, pictures } from '@/components/destination/Gallery';
import { CityDetailDocument, type CityDetailQuery } from '@/graphql/generated';

type Guide = NonNullable<CityDetailQuery['city']>;
export function Budget({ budget }: { budget: Guide['budgets'][number] | undefined }) {
  if (!budget) return <p>Accommodation and food estimates are not available yet.</p>;
  const today = new Date().toISOString().slice(0, 10);
  if (
    (budget.validUntil && budget.validUntil.slice(0, 10) < today) ||
    (budget.effectiveFrom && budget.effectiveFrom.slice(0, 10) > today)
  )
    return <p>No current estimate. Enter your own room and meal rates in the planner.</p>;
  const currency = budget.currencyCode;
  if (!/^[A-Z]{3}$/.test(currency)) return <p>Currency unavailable.</p>;
  const formatter = new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency,
    currencyDisplay: 'code',
  });
  const scale = 10 ** (formatter.resolvedOptions().maximumFractionDigits ?? 2);
  const money = (amount: number) => formatter.format(amount / scale);
  return (
    <>
      <Badge>{review(budget.verificationStatus)} · Daily ranges</Badge>
      <div className="my-5 grid gap-4 md:grid-cols-2">
        {(
          [
            [
              BedDouble,
              'Accommodation per room per night',
              budget.accommodationMinMinor,
              budget.accommodationMaxMinor,
            ],
            [Utensils, 'Food per person per day', budget.foodMinMinor, budget.foodMaxMinor],
          ] as const
        ).map(([Icon, label, min, max]) => (
          <Card key={label} className="p-6">
            <Icon aria-hidden className="mb-4 text-primary" />
            <h3>{label}</h3>
            <p className="mt-2 font-heading text-xl">
              {money(min)} – {money(max)}
            </p>
          </Card>
        ))}
      </div>
      <p className="text-sm">
        {budget.methodology} {budget.verifiedAt && 'Reviewed ' + budget.verifiedAt.slice(0, 10)}{' '}
        {budget.validUntil && 'Valid through ' + budget.validUntil.slice(0, 10)}{' '}
        {budget.source?.url.startsWith('https://') && (
          <a className="underline" href={budget.source.url}>
            {budget.source.title}
          </a>
        )}
      </p>
      <p className="text-sm">
        Planning figures only. Booking prices can vary. Flights, transport, admission, visas,
        insurance and shopping are excluded.
      </p>
    </>
  );
}
function Climate({ rows }: { rows: Guide['climates'] }) {
  const temp = (value?: number | null) => (value == null ? '—' : value / 10 + ' °C');
  if (!rows.length) return <p>No historical observations available.</p>;
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <caption className="pb-4 text-left">Monthly averages · A dash means no record.</caption>
        <thead>
          <tr>
            {['Month', 'Low', 'High', 'Rain', 'Review'].map((label) => (
              <th className="p-2" scope="col" key={label}>
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id} className="border-t border-primary/15">
              <th className="py-4 pl-2" scope="row">
                {monthName(row.month)}
              </th>
              <td className="p-2">{temp(row.averageLowCelsiusTenths)}</td>
              <td className="p-2">{temp(row.averageHighCelsiusTenths)}</td>
              <td className="p-2">
                {row.rainfallMillimetres == null ? '—' : row.rainfallMillimetres + ' mm'}
              </td>
              <td className="p-2">{review(row.verificationStatus)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function CityPage() {
  const { countrySlug = '', citySlug = '' } = useParams();
  const result = useQuery(CityDetailDocument, { variables: { countrySlug, citySlug } });
  const city = result.data?.city;
  if (!city || result.error) return <GuideState result={result} kind="City" />;
  const base = '/destinations/' + city.country.slug;
  const photos = pictures(city.images, countrySlug, citySlug);
  const attractions = city.attractions.filter((item) => item.name !== 'Demonstration landmark');
  const demo = city.verificationStatus === 'DEMONSTRATION';
  const sampleTips = [
    'Confirm opening hours directly with the venue.',
    'Ask permission before photographing people.',
    'Check your return route before leaving for the day.',
  ];
  const tips = city.insights.filter((i) => i.category === 'tip');
  return (
    <>
      <Hero
        parent={{ label: city.country.name, href: base }}
        name={city.name}
        area={city.country.name}
        status={city.verificationStatus}
        summary={
          demo && attractions[0]
            ? 'Start with ' + attractions[0].name + ' and explore at your own pace.'
            : city.summary
        }
        image={photos[0]?.src ?? '/placeholders/destination.svg'}
        credit={photos[0]?.credit ?? 'Illustration'}
        sections={[
          'Overview',
          'Attractions',
          'Food',
          'Culture',
          'Budget',
          'Weather',
          'Climate',
          'Planning',
          'Tips',
          'Explore',
        ]}
      />
      <Container className="pb-14">
        <Section id="Overview" title={'A day in ' + city.name}>
          <div className="grid gap-6 md:grid-cols-2">
            <p className="text-lg leading-8">{city.summary}</p>
            <p className="text-sm leading-7">
              {city.source?.title ?? 'Source unavailable'} · {review(city.verificationStatus)}
              <br />
              Time zone · {city.timezone ?? 'Not available'}
            </p>
          </div>
        </Section>
        <Section id="Attractions" title="Top attractions">
          {attractions.length ? (
            <ol className="grid gap-4 md:grid-cols-2">
              {attractions.map((place, i) => (
                <li key={place.id}>
                  <Card className="p-6">
                    <Badge>{review(place.verificationStatus)}</Badge>
                    <h3 className="my-3 font-heading text-2xl">
                      {i + 1}. {place.name}
                    </h3>
                    <p>{place.description}</p>
                  </Card>
                </li>
              ))}
            </ol>
          ) : (
            <p>Attractions are awaiting review.</p>
          )}
        </Section>
        <Section
          id="Food"
          title={city.dishes.length >= 10 ? 'Top 10 local dishes' : 'Local dishes'}
        >
          {demo && (
            <p className="mb-4">
              Sample menu for {city.country.name}. Local availability and ranking are unverified.
            </p>
          )}
          <Link
            className="inline-block py-3 font-semibold underline"
            to={'/food/country/' + countrySlug + '/' + citySlug}
          >
            View {city.name} menu
          </Link>
          <Dishes items={city.dishes.map((link) => link.dish)} />
        </Section>
        <Section id="Culture" title="People and culture">
          <Gallery
            key={city.id}
            photos={
              demo && countrySlug === 'japan' && photos[1]?.src === '/guides/pottery.jpg'
                ? [photos[1], photos[0]!, ...photos.slice(2)]
                : photos
            }
          />
        </Section>
        <Section id="Budget" title="Daily budget">
          <Budget budget={city.budgets[0]} />
          <Link
            className="mt-4 inline-block font-semibold underline"
            to={'/budget-planner?city=' + countrySlug + '/' + citySlug}
          >
            Plan a stay in {city.name}
          </Link>
        </Section>
        <Section id="Weather" title="Best visiting months">
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              {city.bestVisitMonths.length ? (
                city.bestVisitMonths.map((item) => (
                  <div key={item.id} className="mb-4">
                    <h3 className="mb-2 font-heading text-2xl">{monthName(item.month)}</h3>
                    <Badge>{review(item.verificationStatus)}</Badge>
                    <p className="mt-2">{item.reason}</p>
                  </div>
                ))
              ) : (
                <p>No recommended months recorded.</p>
              )}
            </div>
            <Card className="flex items-center gap-5 p-6">
              <CloudSun size={40} aria-hidden />
              <div>
                <h3 className="font-semibold">Current weather</h3>
                <p>Live conditions are unavailable.</p>
              </div>
            </Card>
          </div>
        </Section>
        <Section id="Climate" title="Historical climate">
          <Climate rows={city.climates} />
        </Section>
        <Section id="Planning" title="What to weigh up">
          <div className="grid gap-6 md:grid-cols-2">
            {[true, false].map((positive) => {
              const records = city.insights.filter(
                (item) =>
                  item.advantage === positive &&
                  item.category !== 'tip' &&
                  item.title !== 'Demonstration advantage',
              );
              const label = positive ? 'Advantages' : 'Disadvantages';
              return (
                <Card className="p-6" key={label}>
                  <h3 className="mb-4 font-heading text-2xl">{label}</h3>
                  {records.length ? (
                    records.map((item) => (
                      <div key={item.id}>
                        <Badge>{review(item.verificationStatus)}</Badge>
                        <h4 className="font-semibold">{item.title}</h4>
                        <p>{item.body}</p>
                      </div>
                    ))
                  ) : demo ? (
                    <>
                      <Badge>Sample itinerary</Badge>
                      <p className="mt-3">
                        {positive
                          ? 'A single starting point leaves time for an unhurried meal and a walk.'
                          : 'A short visit leaves little room for a second neighbourhood or unexpected closures.'}
                      </p>
                    </>
                  ) : (
                    <p>No notes available.</p>
                  )}
                </Card>
              );
            })}
          </div>
        </Section>
        <Section id="Tips" title="Practical travel tips">
          <ul className="list-disc space-y-3 pl-5">
            {tips.length
              ? tips.map((item) => (
                  <li key={item.id}>
                    {item.body} · {review(item.verificationStatus)}
                  </li>
                ))
              : sampleTips.map((tip) => <li key={tip}>{tip}</li>)}
          </ul>
        </Section>
        <Section id="Explore" title={'More cities in ' + city.country.name}>
          <Related
            base={base}
            items={city.country.cities.filter((c) => c.slug !== city.slug).slice(0, 3)}
          />
        </Section>
      </Container>
    </>
  );
}
