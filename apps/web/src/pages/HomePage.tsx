import { useQuery } from '@apollo/client/react';
import { HomeDocument } from '@/graphql/generated';
import { QueryFeedback } from '@/graphql/feedback';
import { cover, collection } from '@/graphql/images';
import { useMemo, useState } from 'react';
import { ArrowRight, CalendarDays, Compass, Landmark } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Container } from '@/components/layout/Container';
import { SectionHeading } from '@/components/layout/SectionHeading';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { SearchBar } from '@/components/ui/SearchBar';
import { Card } from '@/components/ui/Card';
import { CountryCard } from '@/components/travel/CountryCard';
import { CityCard } from '@/components/travel/CityCard';
import { DishCard } from '@/components/travel/DishCard';
import { ResponsiveImage } from '@/components/travel/ResponsiveImage';
export function HomePage() {
  const result = useQuery(HomeDocument);
  const countries = useMemo(() => result.data?.countries ?? [], [result.data]);
  const continents = ['All', ...new Set(countries.map((c) => c.continent))];
  const cities = result.data?.cities ?? [];
  const dishes = result.data?.dishes ?? [];
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [continent, setContinent] = useState<(typeof continents)[number]>('All');

  const filteredCountries = useMemo(
    () =>
      continent === 'All'
        ? countries
        : countries.filter((country) => country.continent === continent),
    [continent, countries],
  );

  return (
    <>
      <section className="relative isolate min-h-[620px] overflow-hidden text-white sm:min-h-[680px]">
        <ResponsiveImage
          src={collection.find((p) => p.id === 'kinkaku')?.src ?? '/placeholders/destination.svg'}
          alt="Golden pavilion reflected in a pond in Kyoto"
          fetchPriority="high"
          sizes="100vw"
          className="absolute inset-0 -z-20 size-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#102f27]/90 via-[#102f27]/55 to-[#102f27]/15" />
        <Container className="flex min-h-[620px] items-end py-14 sm:min-h-[680px] sm:py-20 lg:items-center lg:py-24">
          <div className="max-w-3xl">
            <Badge className="border-white/20 bg-white/10 text-white backdrop-blur">
              {countries.length || 'Explore'} countries | Demonstration data
            </Badge>
            <p className="mt-6 text-sm font-semibold uppercase tracking-[0.24em] text-accent">
              Every Destination Has a Story
            </p>
            <h1 className="mt-4 max-w-3xl font-heading text-5xl font-bold leading-[0.95] sm:text-6xl lg:text-[76px]">
              The world is waiting for you.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-white/80 sm:text-lg">
              Thoughtful journeys begin with a place that moves you. Explore cultures, cities and
              local flavours.
            </p>
            <div className="mt-8 max-w-2xl">
              <SearchBar
                value={query}
                onChange={setQuery}
                onSubmit={(value) => navigate(`/search?q=${encodeURIComponent(value)}`)}
                placeholder="Where do you want to go?"
              />
            </div>
          </div>
        </Container>
      </section>

      <QueryFeedback {...result} />
      <section id="featured" className="py-16 sm:py-20">
        <Container>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">
                Featured destinations
              </p>
              <h2 className="font-heading text-3xl font-bold sm:text-4xl">
                Places with a story to tell
              </h2>
            </SectionHeading>
            <Button variant="outline" onClick={() => navigate('/destinations')}>
              View all countries <ArrowRight className="size-4" />
            </Button>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {countries.slice(0, 6).map((country) => (
              <CountryCard
                key={country.slug}
                name={country.name}
                region={country.continent}
                image={cover(country)}
                href={`/destinations/${country.slug}`}
              />
            ))}
          </div>
        </Container>
      </section>

      <section id="countries" className="border-y border-primary/10 bg-white py-16 sm:py-20">
        <Container>
          <SectionHeading>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">
              {countries.length && countries.length < 50
                ? 'Explore all ' + countries.length + ' countries'
                : 'Explore countries'}
            </p>
            <h2 className="font-heading text-3xl font-bold sm:text-4xl">
              Choose a corner of the world
            </h2>
          </SectionHeading>
          <div
            className="mt-7 flex gap-2 overflow-x-auto pb-2"
            aria-label="Filter countries by continent"
          >
            {continents.map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={continent === item}
                onClick={() => setContinent(item)}
                className="min-h-11 shrink-0 rounded-full border border-primary/15 px-5 text-sm font-semibold transition-colors data-[active=true]:bg-primary data-[active=true]:text-white"
                data-active={continent === item}
              >
                {item}
              </button>
            ))}
          </div>
          <p className="mt-3 text-sm text-text/60" aria-live="polite">
            {filteredCountries.length} countries shown
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredCountries.map((country) => (
              <CountryCard
                key={country.slug}
                name={country.name}
                region={country.continent}
                image={cover(country)}
                href={`/destinations/${country.slug}`}
              />
            ))}
          </div>
        </Container>
      </section>

      <section id="cities" className="py-16 sm:py-20">
        <Container>
          <SectionHeading>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">
              Popular tourist cities
            </p>
            <h2 className="font-heading text-3xl font-bold sm:text-4xl">
              Iconic streets, hidden corners
            </h2>
          </SectionHeading>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {cities.slice(0, 8).map((city) => (
              <CityCard
                key={`${city.country.slug}-${city.slug}`}
                name={city.name}
                country={city.country.name}
                image={cover(city, 'city', city.country.slug)}
              />
            ))}
          </div>
        </Container>
      </section>

      <section id="stories" className="bg-primary py-16 text-white sm:py-20">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div className="overflow-hidden rounded-[var(--radius-lg)]">
              <ResponsiveImage
                src={collection.find((p) => p.id === 'noodles')?.src ?? '/placeholders/culture.svg'}
                alt="Two cooks preparing noodles"
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <div>
              <Badge className="border-white/20 bg-white/10 text-white">People and culture</Badge>
              <h2 className="mt-5 font-heading text-4xl font-bold sm:text-5xl">
                Meet the heart behind every place.
              </h2>
              <p className="mt-5 max-w-xl leading-7 text-white/75">
                Travel becomes meaningful through makers, communities and traditions. GlobeTales is
                designed to introduce destinations with context and respect.
              </p>
              <Button variant="secondary" className="mt-7" onClick={() => navigate('/about')}>
                Our editorial approach <ArrowRight className="size-4" />
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <section id="food" className="py-16 sm:py-20">
        <Container>
          <SectionHeading>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">
              Discover local flavours
            </p>
            <h2 className="font-heading text-3xl font-bold sm:text-4xl">
              A journey for every appetite
            </h2>
          </SectionHeading>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {dishes.map((dish) => (
              <a key={dish.slug} href={'/food/' + dish.slug}>
                <DishCard
                  name={dish.name}
                  description={dish.description}
                  image={cover(dish, 'dish')}
                />
              </a>
            ))}
          </div>
          <Button className="mt-8" variant="outline" onClick={() => navigate('/food')}>
            Explore dishes <ArrowRight className="size-4" />
          </Button>
        </Container>
      </section>

      <section id="planning" className="border-y border-primary/10 bg-white py-16 sm:py-20">
        <Container>
          <div className="grid gap-5 lg:grid-cols-3">
            {[
              {
                icon: Compass,
                title: 'Plan by destination',
                text: 'Build a clearer shortlist by country and city.',
              },
              {
                icon: CalendarDays,
                title: 'Choose the season',
                text: 'Compare the right time for weather and atmosphere.',
              },
              {
                icon: Landmark,
                title: 'Understand the budget',
                text: 'Estimate accommodation and food only—without hidden assumptions.',
              },
            ].map(({ icon: Icon, title, text }) => (
              <Card key={title} className="p-6">
                <div className="grid size-11 place-items-center rounded-full bg-accent/20">
                  <Icon className="size-5 text-primary" />
                </div>
                <h3 className="mt-5 font-heading text-xl font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-text/65">{text}</p>
              </Card>
            ))}
          </div>
          <div className="mt-8 flex flex-col gap-4 rounded-[var(--radius-lg)] bg-secondary/30 px-6 py-8 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <Badge>Mock estimates</Badge>
              <h2 className="mt-3 font-heading text-2xl font-bold">
                Start with a realistic daily budget
              </h2>
              <p className="mt-2 text-sm text-text/65">
                Accommodation and food only. Flights and extras are intentionally excluded.
              </p>
            </div>
            <Button onClick={() => navigate('/budget-planner')}>Open budget planner</Button>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">
              Best seasonal destinations
            </p>
            <h2 className="font-heading text-3xl font-bold sm:text-4xl">
              When the place meets the moment
            </h2>
          </SectionHeading>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {countries
              .filter((country) => ['japan', 'italy', 'switzerland'].includes(country.slug))
              .map((country) => (
                <Card key={country.slug} className="overflow-hidden">
                  <ResponsiveImage
                    src={cover(country)}
                    alt=""
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover"
                  />
                  <div className="p-5">
                    <Badge>Seasonal mock</Badge>
                    <h3 className="mt-3 font-heading text-xl font-bold">{country.name}</h3>
                    <p className="mt-2 text-sm text-text/65">
                      A curated seasonal story will replace this placeholder in a later approved
                      phase.
                    </p>
                  </div>
                </Card>
              ))}
          </div>
        </Container>
      </section>
    </>
  );
}
