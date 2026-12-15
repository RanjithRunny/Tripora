import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { ReactNode } from 'react';
import { Card } from '@/components/ui/Card';
import { ResponsiveImage } from '@/components/travel/ResponsiveImage';
import { review } from '@/components/destination/Guide';
import { approved, byUrl } from '@/graphql/images';
import type { CuisineCardFragment, DishDetailQuery } from '@/graphql/generated';
import { MediaCredit } from './MediaCredit';

export function FoodCards({
  items,
  ranked = false,
}: {
  items: CuisineCardFragment[];
  ranked?: boolean;
}) {
  if (!items.length)
    return (
      <p role="status" className="py-6">
        No dishes found. Try another search or destination.
      </p>
    );
  return (
    <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {items.map((dish, index) => {
        const photo = approved(dish.images)[0];
        return (
          <li key={dish.id}>
            <Card className="flex h-full flex-col overflow-hidden">
              <Link
                className="group flex-1 focus-visible:-outline-offset-4"
                to={'/food/' + dish.slug}
              >
                <div className="relative overflow-hidden bg-secondary/20">
                  <ResponsiveImage
                    className="aspect-[3/2] w-full object-cover transition-transform group-hover:scale-105"
                    loading="lazy"
                    sizes="(min-width:1280px) 25vw,(min-width:640px) 45vw,100vw"
                    src={photo?.src ?? '/placeholders/food.svg'}
                    fallback="/placeholders/food.svg"
                    alt={photo?.alt ?? ''}
                  />
                  {ranked && (
                    <span className="absolute left-3 top-3 rounded-full bg-primary px-3 py-2 text-sm font-semibold text-white">
                      #{index + 1}
                    </span>
                  )}
                </div>
                <div className="p-5 pb-2">
                  <p className="text-xs font-semibold tracking-wide text-primary">
                    {review(dish.verificationStatus)}
                  </p>
                  <h3 className="mt-2 flex justify-between gap-2 font-heading text-2xl font-bold">
                    {dish.name}
                    <ArrowUpRight className="shrink-0 text-primary" aria-hidden />
                  </h3>
                  {dish.profile?.localName && (
                    <p className="mt-1 text-sm">{dish.profile.localName}</p>
                  )}
                  <p className="mt-2 text-sm leading-6 text-text/75">
                    {dish.profile?.origin ?? dish.description}
                  </p>
                </div>
              </Link>
              <div className="px-5 pb-4 text-xs text-primary">
                {photo ? <MediaCredit src={photo.src} /> : 'Illustration · Photo pending'}
              </div>
            </Card>
          </li>
        );
      })}
    </ol>
  );
}
export function CuisineHero({
  image,
  eyebrow,
  title,
  children,
}: {
  image: string;
  eyebrow: string;
  title: string;
  children: ReactNode;
}) {
  const asset = byUrl.get(image);
  return (
    <section className="my-7 grid overflow-hidden rounded-3xl bg-primary text-white md:grid-cols-2">
      <div className="flex flex-col items-start justify-center gap-5 p-7 sm:p-12 lg:p-16">
        <p className="text-xs font-bold uppercase tracking-[.2em] text-accent">{eyebrow}</p>
        <h1 className="break-words font-heading text-4xl font-bold leading-tight lg:text-6xl">
          {title}
        </h1>
        {children}
      </div>
      <div className="relative min-h-60 md:min-h-96">
        <ResponsiveImage
          src={image}
          fetchPriority="high"
          alt={asset?.alt ?? ''}
          fallback="/placeholders/food.svg"
          className="absolute inset-0 size-full object-cover"
        />
        <span className="absolute bottom-3 right-3 rounded-md bg-black/75 px-3 py-2 text-xs">
          <MediaCredit src={image} fallback="Illustration · Photo pending" />
        </span>
      </div>
    </section>
  );
}
type Profile = NonNullable<DishDetailQuery['dish']>['profile'];
export function DishNotes({ profile }: { profile: Profile }) {
  const price = profile?.price;
  const money = price
    ? new Intl.NumberFormat('en', {
        style: 'currency',
        currency: price.currencyCode,
        currencyDisplay: 'code',
      })
    : null;
  const allergens = profile?.allergens;
  return (
    <div className="grid gap-5 md:grid-cols-2">
      <Card className="space-y-4 p-6">
        <h2 className="font-heading text-2xl">Origins and culture</h2>
        <p>{profile?.origin ?? 'Origin awaiting review'}</p>
        <p>{profile?.significance ?? 'A cultural note is not available yet.'}</p>
        <h3 className="font-bold">Main ingredients</h3>
        <p>
          {profile?.ingredients.length
            ? profile.ingredients.join(', ')
            : 'No ingredient list available.'}
        </p>
        <h3 className="font-bold">Estimated local price</h3>
        {price && money ? (
          <p>
            {money.format(
              price.amountMinor / 10 ** (money.resolvedOptions().maximumFractionDigits ?? 2),
            )}{' '}
            · {price.citySlug} ·{' '}
            <a href={price.sourceUrl} className="underline">
              Reviewed {price.reviewedAt}
            </a>
          </p>
        ) : (
          <p>No verified local price available.</p>
        )}
      </Card>
      <Card className="space-y-4 p-6">
        <h2 className="font-heading text-2xl">Dietary information</h2>
        <p>{profile?.dietary ?? 'Dietary details are unavailable.'}</p>
        <h3 className="font-bold">Allergen information</h3>
        {allergens ? (
          <p>
            {allergens.text} ·{' '}
            <a href={allergens.sourceUrl} className="underline">
              Source reviewed {allergens.reviewedAt}
            </a>
          </p>
        ) : (
          <p>No verified allergen information available.</p>
        )}
        <p className="rounded-xl bg-secondary/25 p-4 text-sm leading-6">
          Recipes and preparation vary. These notes cannot establish whether a dish suits an allergy
          or dietary restriction. Ask the kitchen about ingredients and cross-contact.
        </p>
      </Card>
    </div>
  );
}
