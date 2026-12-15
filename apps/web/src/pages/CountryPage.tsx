import { useQuery } from '@apollo/client/react';
import { CountryDetailDocument } from '@/graphql/generated';
import { QueryFeedback } from '@/graphql/feedback';
import { cover } from '@/graphql/images';
import { Link, useParams } from 'react-router-dom';
import { Container } from '@/components/layout/Container';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { CityCard } from '@/components/travel/CityCard';
import { ResponsiveImage } from '@/components/travel/ResponsiveImage';
import { EmptyState } from '@/components/feedback/EmptyState';

export function CountryPage() {
  const { countrySlug = '' } = useParams();
  const result = useQuery(CountryDetailDocument, { variables: { slug: countrySlug } });
  if (result.loading || result.error) return <QueryFeedback {...result} />;
  const country = result.data?.country;
  if (!country)
    return (
      <Container className="py-16">
        <EmptyState
          title="Country not found"
          description="The catalogue does not contain that country."
        />
      </Container>
    );
  return (
    <>
      <section className="relative min-h-[460px] overflow-hidden text-white">
        <ResponsiveImage
          src={cover(country)}
          alt=""
          fetchPriority="high"
          sizes="100vw"
          className="absolute inset-0 size-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/20" />
        <Container className="relative flex min-h-[460px] items-end py-12">
          <div className="max-w-2xl">
            <Breadcrumbs
              items={[{ label: 'Destinations', href: '/destinations' }, { label: country.name }]}
            />
            <Badge className="mt-6 border-white/20 bg-white/10 text-white">
              {country.verificationStatus} · {country.continent}
            </Badge>
            <h1 className="mt-4 font-heading text-5xl font-bold sm:text-6xl">{country.name}</h1>
            <p className="mt-4 text-lg text-white/80">{country.tagline}</p>
          </div>
        </Container>
      </section>
      <Container className="py-14">
        <h2 className="font-heading text-3xl font-bold">Recommended cities</h2>
        <p className="mt-2 text-sm text-text/65">
          {country.cities.length
            ? 'Selected city guides'
            : 'City guides are not yet available for this country.'}
        </p>
        <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {country.cities.map((city) => (
            <Link key={city.slug} to={`/destinations/${country.slug}/${city.slug}`}>
              <CityCard
                name={city.name}
                country={country.name}
                image={cover(city, 'city', country.slug)}
              />
            </Link>
          ))}
        </div>
        <Card className="mt-10 p-6">
          <h2 className="font-heading text-2xl font-bold">Travel snapshot</h2>
          <p className="mt-3 max-w-3xl leading-7 text-text/70">
            Currency {country.currencyCode} | {country.source?.title ?? 'Source pending'}
          </p>
        </Card>
      </Container>
    </>
  );
}
