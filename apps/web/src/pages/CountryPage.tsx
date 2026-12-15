import { Link, useParams } from 'react-router-dom';
import { Container } from '@/components/layout/Container';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { CityCard } from '@/components/travel/CityCard';
import { ResponsiveImage } from '@/components/travel/ResponsiveImage';
import { getCountry } from '@/data/mockDestinations';
import { EmptyState } from '@/components/feedback/EmptyState';

export function CountryPage() {
  const { countrySlug = '' } = useParams();
  const country = getCountry(countrySlug);
  if (!country)
    return (
      <Container className="py-16">
        <EmptyState
          title="Country not found"
          description="This local mock catalogue does not contain that country."
        />
      </Container>
    );
  return (
    <>
      <section className="relative min-h-[460px] overflow-hidden text-white">
        <ResponsiveImage
          src={country.image}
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
              Local mock · {country.continent}
            </Badge>
            <h1 className="mt-4 font-heading text-5xl font-bold sm:text-6xl">{country.name}</h1>
            <p className="mt-4 text-lg text-white/80">{country.tagline}</p>
          </div>
        </Container>
      </section>
      <Container className="py-14">
        <h2 className="font-heading text-3xl font-bold">Recommended cities</h2>
        <p className="mt-2 text-sm text-text/65">
          This mock phase shows selected cities; the complete 10-city programme is planned for later
          phases.
        </p>
        <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {country.cities.map((city) => (
            <Link key={city.slug} to={`/destinations/${country.slug}/${city.slug}`}>
              <CityCard name={city.name} country={country.name} image={city.image} />
            </Link>
          ))}
        </div>
        <Card className="mt-10 p-6">
          <h2 className="font-heading text-2xl font-bold">Travel snapshot</h2>
          <p className="mt-3 max-w-3xl leading-7 text-text/70">
            Local cultural context, city highlights, seasonal planning and verified budget estimates
            will be connected from the backend in a later phase. This page clearly identifies its
            local mock status.
          </p>
        </Card>
      </Container>
    </>
  );
}
