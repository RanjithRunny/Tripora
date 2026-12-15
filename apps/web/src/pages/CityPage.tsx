import { useParams } from 'react-router-dom';
import { Container } from '@/components/layout/Container';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { BudgetCard } from '@/components/travel/BudgetCard';
import { WeatherCard } from '@/components/travel/WeatherCard';
import { ProsConsCard } from '@/components/travel/ProsConsCard';
import { ResponsiveImage } from '@/components/travel/ResponsiveImage';
import { getCity, getCountry } from '@/data/mockDestinations';
import { EmptyState } from '@/components/feedback/EmptyState';

export function CityPage() {
  const { countrySlug = '', citySlug = '' } = useParams();
  const country = getCountry(countrySlug);
  const city = getCity(countrySlug, citySlug);
  if (!country || !city)
    return (
      <Container className="py-16">
        <EmptyState
          title="City not found"
          description="This local mock catalogue does not contain that city."
        />
      </Container>
    );
  return (
    <Container className="py-10 sm:py-14">
      <Breadcrumbs
        items={[
          { label: 'Destinations', href: '/destinations' },
          { label: country.name, href: `/destinations/${country.slug}` },
          { label: city.name },
        ]}
      />
      <Badge className="mt-6">Mock city guide</Badge>
      <h1 className="mt-4 font-heading text-4xl font-bold sm:text-5xl">{city.name}</h1>
      <p className="mt-3 max-w-2xl text-lg leading-8 text-text/70">{city.summary}</p>
      <ResponsiveImage
        src={city.image}
        alt=""
        loading="lazy"
        sizes="(max-width: 768px) 100vw, 1440px"
        className="mt-8 aspect-[16/8] w-full rounded-[var(--radius-lg)] object-cover"
      />
      <div className="mt-8 grid gap-5 lg:grid-cols-3">
        <BudgetCard accommodation="$80–$160 mock" food="$25–$55 mock" />
        <WeatherCard
          temperature="Illustrative"
          condition="No live weather in mock"
          label="Current weather"
        />
        <Card className="p-5">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary/60">Best time</p>
          <p className="mt-3 font-heading text-xl font-bold">Seasonal guide pending</p>
        </Card>
      </div>
      <div className="mt-5">
        <ProsConsCard
          pros={[
            `Explore ${city.name} with a local-first mindset`,
            'Distinctive city and regional culture',
          ]}
          cons={[
            'Final travel facts require verification',
            'Mock visitor estimates are not production pricing',
          ]}
        />
      </div>
    </Container>
  );
}
