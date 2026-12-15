import { useQuery } from '@apollo/client/react';
import { Link, useParams } from 'react-router-dom';
import { ArrowUpRight, Languages, Coins, Landmark } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { Card } from '@/components/ui/Card';
import { ResponsiveImage } from '@/components/travel/ResponsiveImage';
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
import { CountryDetailDocument } from '@/graphql/generated';
import { guideSamples } from '@/data/guideSamples';
import { getCountry, getCity } from '@/data/mockDestinations';

export function CountryPage() {
  const { countrySlug = '' } = useParams();
  const result = useQuery(CountryDetailDocument, { variables: { slug: countrySlug } });
  const country = result.data?.country;
  if (!country || result.error) return <GuideState result={result} kind="Country" />;
  const sample =
    country.verificationStatus === 'DEMONSTRATION' ? guideSamples[country.slug] : undefined;
  const photos = pictures(country.images, country.slug);
  const cities = [...country.cities]
    .sort(
      (a, b) => Number(!!getCity(country.slug, b.slug)) - Number(!!getCity(country.slug, a.slug)),
    )
    .slice(0, 10);
  const months = [
    ...new Set(
      cities.flatMap((city) =>
        city.bestVisitMonths.map((m) => monthName(m.month) + ' · ' + review(m.verificationStatus)),
      ),
    ),
  ];
  const intro =
    country.tagline ??
    (sample ? getCountry(country.slug)?.tagline : null) ??
    'A country introduction is not available yet.';
  const related = (result.data?.countries ?? [])
    .filter((c) => c.slug !== country.slug)
    .sort(
      (a, b) =>
        Number(b.continent === country.continent) - Number(a.continent === country.continent),
    )
    .slice(0, 3);
  return (
    <>
      <Hero
        name={country.name}
        status={country.verificationStatus}
        area={country.continent}
        summary={intro}
        image={photos[0]?.src ?? '/placeholders/destination.svg'}
        credit={photos[0]?.credit ?? 'Illustration'}
        sections={['Overview', 'Cities', 'Cuisine', 'Seasons', 'Culture', 'Gallery', 'Explore']}
      />
      <Container className="pb-14">
        <Section id="Overview" title={country.name + ' at a glance'}>
          {cities.length > 1 && (
            <p className="mb-6 max-w-3xl text-lg leading-8">
              Start with {cities[0]?.name} and {cities[1]?.name}, then compare {country.name}?s
              other city guides, local menus and seasonal ideas.{' '}
              {sample && 'These examples are unverified.'}
            </p>
          )}
          <div className="grid gap-4 sm:grid-cols-3">
            {(
              [
                [Landmark, 'Capital', sample?.[0]],
                [Languages, 'Language', sample?.[1]],
                [Coins, 'Currency', country.currencyCode],
              ] as const
            ).map(([Icon, label, value]) => (
              <Card key={label} className="flex items-center gap-4 p-5">
                <Icon aria-hidden className="shrink-0 text-primary" />
                <div>
                  <p className="text-sm text-primary">{label}</p>
                  <p className="font-heading text-xl">{value ?? 'Not available'}</p>
                </div>
              </Card>
            ))}
          </div>
          <p className="mt-5 text-sm">
            {country.source?.title ?? 'No source supplied'} · {review(country.verificationStatus)}
          </p>
        </Section>
        <Section
          id="Cities"
          title={cities.length === 10 ? 'Top 10 cities to explore' : 'Recommended cities'}
        >
          <p className="mb-5">
            Illustrative shortlist · {cities.length} of 10 city guides available. The order is not a
            verified ranking.
          </p>
          <ol className="grid gap-x-7 gap-y-3 md:grid-cols-2">
            {cities.map((city, i) => (
              <li key={city.id}>
                <Link
                  to={'/destinations/' + country.slug + '/' + city.slug}
                  className="group block overflow-hidden rounded-2xl bg-white shadow-card"
                >
                  {i < 2 && (
                    <ResponsiveImage
                      src={
                        pictures(city.images, country.slug, city.slug)[0]?.src ??
                        '/placeholders/destination.svg'
                      }
                      loading="lazy"
                      alt=""
                      className="aspect-[2/1] w-full object-cover"
                    />
                  )}
                  <div className="flex items-center gap-4 p-5">
                    <span className="font-heading text-2xl text-primary/60">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <div className="flex-1">
                      <h3 className="font-heading text-2xl group-hover:underline">{city.name}</h3>
                      <small>{review(city.verificationStatus)}</small>
                    </div>
                    <ArrowUpRight aria-hidden />
                  </div>
                </Link>
              </li>
            ))}
          </ol>
        </Section>
        <Section id="Cuisine" title={'A taste of ' + country.name}>
          <Link
            className="inline-block py-3 font-semibold underline"
            to={'/food/country/' + country.slug}
          >
            Explore {country.name} cuisine
          </Link>
          <Dishes items={result.data?.dishes.slice(0, 6) ?? []} />
        </Section>
        <div className="grid gap-x-12 md:grid-cols-2">
          <Section id="Seasons" title="Best visiting seasons">
            <p className="text-lg">
              {sample ? sample[2] + ' · Unverified example' : 'Seasonal guidance unavailable.'}
            </p>
            {months.length > 0 && <p className="mt-3">From city guides: {months.join(', ')}</p>}
          </Section>
          <Section id="Culture" title="Culture and people">
            <p className="leading-8">
              {sample ? sample[3] : 'A local perspective is not available yet.'}
            </p>
            {sample && <small>Illustrative itinerary</small>}
          </Section>
        </div>
        <Section id="Gallery" title={'Scenes from ' + country.name}>
          <Gallery key={country.slug} photos={photos} />
        </Section>
        <Section id="Explore" title="Related countries">
          <Related items={related} base="/destinations" />
        </Section>
      </Container>
    </>
  );
}
