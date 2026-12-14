import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { SearchBar } from '@/components/ui/SearchBar';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Container } from '@/components/layout/Container';
import { SectionHeading } from '@/components/layout/SectionHeading';
import { CountryCard } from '@/components/travel/CountryCard';
import { CityCard } from '@/components/travel/CityCard';
import { DishCard } from '@/components/travel/DishCard';
import { ImageGallery } from '@/components/travel/ImageGallery';
import { BudgetCard } from '@/components/travel/BudgetCard';
import { WeatherCard } from '@/components/travel/WeatherCard';
import { ProsConsCard } from '@/components/travel/ProsConsCard';
import { LoadingSkeleton } from '@/components/feedback/LoadingSkeleton';
import { EmptyState } from '@/components/feedback/EmptyState';
import { ErrorState } from '@/components/feedback/ErrorState';

export function DesignSystemPage() {
  return (
    <Container className="py-10 sm:py-14">
      <Breadcrumbs items={[{ label: 'GlobeTales', href: '/' }, { label: 'Design system' }]} />
      <div className="mt-8 max-w-3xl">
        <Badge>Development showcase</Badge>
        <h1 className="mt-4 font-heading text-4xl font-bold leading-tight sm:text-5xl">
          GlobeTales design system
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-text/70">
          A mobile-first, accessible foundation for premium destination storytelling. No production
          destination data or licensed photography is implied.
        </p>
      </div>

      <section className="mt-12" aria-labelledby="foundations-heading">
        <SectionHeading id="foundations-heading">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">Foundations</p>
          <h2 className="font-heading text-3xl font-bold">Colours and controls</h2>
        </SectionHeading>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-5">
          {[
            ['Primary', 'bg-primary'],
            ['Accent', 'bg-accent'],
            ['Background', 'bg-background'],
            ['Text', 'bg-text'],
            ['Secondary', 'bg-secondary'],
          ].map(([label, colour]) => (
            <div key={label}>
              <div
                className={`h-20 rounded-[var(--radius-md)] border border-primary/10 ${colour}`}
              />
              <p className="mt-2 text-sm font-semibold">{label}</p>
            </div>
          ))}
        </div>
        <Card className="mt-6 flex flex-wrap items-center gap-3 p-5">
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Badge>Badge</Badge>
        </Card>
        <div className="mt-4 max-w-xl">
          <SearchBar />
        </div>
      </section>

      <section className="mt-14" aria-labelledby="travel-heading">
        <SectionHeading id="travel-heading">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">
            Travel content
          </p>
          <h2 className="font-heading text-3xl font-bold">Reusable editorial cards</h2>
        </SectionHeading>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <CountryCard name="Japan" region="East Asia" image="/placeholders/destination.svg" />
          <CityCard name="Kyoto" country="Japan" image="/placeholders/destination.svg" />
          <DishCard
            name="Seasonal local dish"
            description="Illustrative dish card copy. Final content requires verified sources."
            image="/placeholders/food.svg"
          />
          <BudgetCard accommodation="$000–$000 mock" food="$000–$000 mock" />
          <WeatherCard temperature="18°C" condition="Illustrative sample" label="Current weather" />
        </div>
        <div className="mt-5">
          <ProsConsCard pros={['Illustrative advantage']} cons={['Illustrative consideration']} />
        </div>
      </section>

      <section className="mt-14" aria-labelledby="media-heading">
        <SectionHeading id="media-heading">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">Media</p>
          <h2 className="font-heading text-3xl font-bold">Responsive gallery</h2>
        </SectionHeading>
        <div className="mt-6">
          <ImageGallery
            images={[
              { src: '/placeholders/destination.svg', alt: 'Illustrative destination landscape' },
              { src: '/placeholders/culture.svg', alt: 'Illustrative cultural scene' },
              { src: '/placeholders/food.svg', alt: 'Illustrative local food presentation' },
            ]}
          />
        </div>
      </section>

      <section className="mt-14" aria-labelledby="states-heading">
        <SectionHeading id="states-heading">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">States</p>
          <h2 className="font-heading text-3xl font-bold">Loading, empty and error</h2>
        </SectionHeading>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          <div className="grid gap-3">
            <LoadingSkeleton className="h-40" />
            <LoadingSkeleton className="h-5 w-2/3" />
          </div>
          <EmptyState title="No destinations" description="Try a broader destination search." />
          <ErrorState title="Content unavailable" />
        </div>
      </section>
    </Container>
  );
}
