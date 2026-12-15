import { useQuery } from '@apollo/client/react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { useEffect } from 'react';
import { Container } from '@/components/layout/Container';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Button } from '@/components/ui/Button';
import { GuideState, review } from '@/components/destination/Guide';
import { Gallery } from '@/components/destination/Gallery';
import { CuisineHero, DishNotes, FoodCards } from '@/components/cuisine/Cuisine';
import { QueryFeedback } from '@/graphql/feedback';
import { approved, collection } from '@/graphql/images';
import {
  CuisineListDocument,
  CountryCuisineDocument,
  CityCuisineDocument,
  DishDetailDocument,
  RelatedCuisineDocument,
} from '@/graphql/generated';

const heading = 'mb-5 mt-10 font-heading text-3xl font-bold';
const chip =
  'inline-flex min-h-11 items-center rounded-full border border-primary/30 px-4 py-2 text-sm font-medium text-primary hover:bg-secondary/30';
const root = { label: 'Flavours', href: '/food' };
const countryPath = (slug: string) => '/food/country/' + slug;
const photoFor = (id: string) =>
  collection.find((p) => p.id === id)?.src ?? '/placeholders/food.svg';
function useTitle(title: string) {
  useEffect(() => {
    const old = document.title;
    document.title = title + ' | GlobeTales';
    document.scrollingElement?.scrollTo?.({ top: 0, behavior: 'instant' });
    return () => {
      document.title = old;
    };
  }, [title]);
}
export function FoodPage() {
  const [params, setParams] = useSearchParams();
  const query = params.get('q')?.trim() ?? '';
  const invalid = query.length > 80 || /[<>%_\\]/.test(query);
  const page = Number(params.get('page') ?? 0);
  const offset = Number.isInteger(page) && page >= 0 && page <= 83 ? page * 12 : 0;
  const result = useQuery(CuisineListDocument, {
    skip: invalid,
    variables: { offset, ...(query && { query }) },
  });
  useTitle('Discover local flavours');
  const items = result.data?.dishes ?? [];
  function changePage(next: number) {
    setParams({ q: query, page: String(next) });
    document.getElementById('catalogue')?.focus();
  }
  return (
    <Container className="pb-14 pt-5">
      <CuisineHero
        image={photoFor('ramen')}
        eyebrow="The GlobeTales kitchen"
        title="Discover local flavours"
      >
        <p className="max-w-md leading-7">
          Explore a country through its kitchens, from a counter seat to a family table.
        </p>
        <Link
          className="rounded-full bg-background px-6 py-3 font-semibold text-primary"
          to="/food/ramen"
        >
          Explore ramen →
        </Link>
      </CuisineHero>
      <h2 className={heading}>Explore by country</h2>
      <nav aria-label="Country cuisines" className="flex flex-wrap gap-2">
        {result.data?.countries.map((c) => (
          <Link className={chip} key={c.id} to={countryPath(c.slug)}>
            {c.name}
          </Link>
        ))}
      </nav>
      {!query && !offset && (
        <>
          <h2 className={heading}>From the kitchen</h2>
          <Gallery
            photos={collection.filter((p) =>
              ['masala-dosa', 'carbonara', 'noodles'].includes(p.id),
            )}
          />
        </>
      )}
      <section id="catalogue" tabIndex={-1} className="scroll-mt-24">
        <h2 className={heading}>Dish catalogue</h2>
        <form
          role="search"
          aria-label="Dish catalogue"
          className="mb-7 flex flex-wrap gap-3"
          onSubmit={(e) => {
            e.preventDefault();
            const q = String(new FormData(e.currentTarget).get('q') ?? '').trim();
            setParams(q ? { q } : {});
          }}
        >
          <input
            key={query}
            name="q"
            type="search"
            aria-label="Search dishes"
            placeholder="Search dishes"
            maxLength={80}
            defaultValue={query}
            className="min-h-11 min-w-0 flex-1 rounded-full border border-primary/30 bg-white px-5"
          />
          <Button type="submit">Search</Button>
          {query && (
            <Button variant="outline" onClick={() => setParams({})}>
              Clear
            </Button>
          )}
        </form>
        {invalid ? (
          <p role="alert">
            Use up to 80 characters without angle brackets, percent, underscore or backslash.
          </p>
        ) : result.loading || result.error ? (
          <QueryFeedback {...result} />
        ) : (
          <FoodCards items={items.slice(0, 12)} />
        )}
        <div className="mt-7 flex flex-wrap items-center gap-4">
          <Button
            variant="outline"
            disabled={!offset || result.loading}
            onClick={() => changePage(offset / 12 - 1)}
          >
            Previous
          </Button>
          <span aria-live="polite">Page {offset / 12 + 1}</span>
          <Button
            variant="outline"
            disabled={items.length <= 12 || offset >= 996 || result.loading}
            onClick={() => changePage(offset / 12 + 1)}
          >
            Next
          </Button>
        </div>
      </section>
    </Container>
  );
}

export function CountryCuisinePage() {
  const { countrySlug = '' } = useParams();
  const result = useQuery(CountryCuisineDocument, { variables: { slug: countrySlug } });
  const country = result.data?.country;
  useTitle((country?.name ?? 'Country') + ' cuisine');
  if (!country || result.error) return <GuideState result={result} kind="Country" />;
  const dishes = result.data?.dishes ?? [];
  const foods = dishes.flatMap((d) => approved(d.images));
  const cultural = approved(country.images);
  return (
    <Container className="py-10">
      <Breadcrumbs items={[root, { label: country.name }]} />
      <CuisineHero
        title={'A taste of ' + country.name}
        image={foods[0]?.src ?? cultural[0]?.src ?? '/placeholders/food.svg'}
        eyebrow={review(country.verificationStatus)}
      >
        <p>
          Browse the sample menu or choose a city to see its ten selections. Local availability is
          unverified.
        </p>
        <Link className="underline" to={'/destinations/' + countrySlug}>
          Open {country.name} guide
        </Link>
      </CuisineHero>
      <h2 className={heading}>Choose a city</h2>
      <nav className="flex flex-wrap gap-2" aria-label="City menus">
        {country.cities.map((city) => (
          <Link key={city.id} className={chip} to={countryPath(countrySlug) + '/' + city.slug}>
            {city.name}
          </Link>
        ))}
        {!country.cities.length && 'No city menus yet.'}
      </nav>
      <h2 className={heading}>Local dishes</h2>
      <FoodCards items={dishes} />
      {cultural.length > 0 && (
        <>
          <h2 className={heading}>People and place</h2>
          <Gallery photos={cultural} />
        </>
      )}
    </Container>
  );
}
export function CityCuisinePage() {
  const { countrySlug = '', citySlug = '' } = useParams();
  const result = useQuery(CityCuisineDocument, { variables: { countrySlug, citySlug } });
  const city = result.data?.city;
  useTitle((city?.name ?? 'City') + ' dishes');
  if (!city || result.error) return <GuideState result={result} kind="City" />;
  return (
    <Container className="py-10">
      <Breadcrumbs
        items={[
          root,
          { label: city.country.name, href: countryPath(countrySlug) },
          { label: city.name },
        ]}
      />
      <h1 className="my-6 font-heading text-4xl font-bold">
        {city.name} · {city.dishes.length >= 10 ? 'Top 10 dishes' : 'Local dishes'}
      </h1>
      <p className="mb-5">
        {review(city.verificationStatus)} · These sample selections do not confirm local
        availability or popularity.
      </p>
      <Link className={chip + ' mb-7'} to={'/destinations/' + countrySlug + '/' + citySlug}>
        Explore {city.name}
      </Link>
      <FoodCards ranked items={city.dishes.slice(0, 10).map((item) => item.dish)} />
    </Container>
  );
}

export function DishPage() {
  const { dishSlug = '' } = useParams();
  const result = useQuery(DishDetailDocument, { variables: { slug: dishSlug } });
  const dish = result.data?.dish;
  const country = dish?.cities[0]?.country;
  const related = useQuery(RelatedCuisineDocument, {
    variables: { countrySlug: country?.slug ?? '' },
    skip: !country,
  });
  useTitle(dish?.name ?? 'Dish');
  if (!dish || result.error) return <GuideState result={result} kind="Dish" />;
  const photos = approved(dish.images);
  return (
    <Container className="py-10">
      <Breadcrumbs
        items={[
          root,
          ...(country ? [{ label: country.name, href: countryPath(country.slug) }] : []),
          { label: dish.name },
        ]}
      />
      <CuisineHero
        title={dish.name}
        eyebrow={review(dish.verificationStatus)}
        image={photos[0]?.src ?? '/placeholders/food.svg'}
      >
        {dish.profile?.localName && <p className="text-2xl">{dish.profile.localName}</p>}
        <p>{dish.description}</p>
        <small>{dish.source?.title ?? 'Source pending'}</small>
      </CuisineHero>
      <DishNotes profile={dish.profile} />
      <h2 className={heading}>Recommended destinations</h2>
      <p className="mb-5">Explore the guides that include this dish in their sample menu.</p>
      <nav className="flex flex-wrap gap-2" aria-label="Recommended destinations">
        {dish.cities.map((c) => (
          <Link className={chip} key={c.id} to={'/destinations/' + c.country.slug + '/' + c.slug}>
            {c.name} · {c.country.name}
          </Link>
        ))}
        {!dish.cities.length && 'No destination links available.'}
      </nav>
      {photos.length > 1 && (
        <>
          <h2 className={heading}>Food photography</h2>
          <Gallery photos={photos} />
        </>
      )}
      <h2 className={heading}>Related dishes</h2>
      {related.loading || related.error ? (
        <QueryFeedback {...related} />
      ) : (
        <FoodCards
          items={(related.data?.dishes ?? []).filter((d) => d.slug !== dishSlug).slice(0, 4)}
        />
      )}
    </Container>
  );
}
