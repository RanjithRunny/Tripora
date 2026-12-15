import { MediaCredit } from '@/components/cuisine/MediaCredit';
import { useEffect, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { LoadingSkeleton } from '@/components/feedback/LoadingSkeleton';
import { ResponsiveImage } from '@/components/travel/ResponsiveImage';
import { EmptyState } from '@/components/feedback/EmptyState';
import { QueryFeedback } from '@/graphql/feedback';
import type { VerificationStatus } from '@/graphql/generated';

export const review = (status: VerificationStatus) =>
  ({ DEMONSTRATION: 'Demo · unverified', ESTIMATED: 'Estimate', VERIFIED: 'Verified' })[status];
export const monthName = (month: number) =>
  month >= 1 && month <= 12
    ? new Date(2020, month - 1, 1).toLocaleString('en-GB', { month: 'long' })
    : 'Unknown month';

export function GuideState({
  result,
  kind,
}: {
  result: { loading: boolean; error?: unknown; refetch: () => Promise<unknown> };
  kind: string;
}) {
  return (
    <Container className="py-12">
      {result.loading ? (
        <div role="status" aria-label="Loading destination">
          <LoadingSkeleton className="h-96" />
          <LoadingSkeleton className="mt-10 h-10 w-2/3" />
          <LoadingSkeleton className="mt-6 h-40" />
        </div>
      ) : result.error ? (
        <QueryFeedback {...result} />
      ) : (
        <>
          <meta name="robots" content="noindex" />
          <EmptyState
            title={kind + ' not found'}
            description="There is no guide at this address."
          />
          <Link className="inline-block p-4 underline" to="/destinations">
            Explore destinations
          </Link>
        </>
      )}
    </Container>
  );
}
type Crumb = { label: string; href?: string };
export function Hero({
  name,
  parent,
  summary,
  image,
  credit,
  status,
  area,
  sections,
}: {
  name: string;
  parent?: Crumb;
  summary: string;
  image: string;
  credit: string;
  status: VerificationStatus;
  area: string;
  sections: string[];
}) {
  const title = [name, parent?.label].filter(Boolean).join(', ') + ' travel guide | GlobeTales';
  const path = window.location.pathname;
  useEffect(() => {
    const previous = document.title;
    const description = document.querySelector('meta[name="description"]');
    const original = description?.getAttribute('content') ?? '';
    document.title = title;
    description?.setAttribute('content', review(status) + ' — ' + summary.slice(0, 155));
    const target = document.getElementById(window.location.hash.slice(1));
    if (target) target.scrollIntoView?.();
    else document.scrollingElement?.scrollTo?.({ top: 0, behavior: 'instant' });
    return () => {
      document.title = previous;
      description?.setAttribute('content', original);
    };
  }, [title, summary, status, path]);
  return (
    <>
      <link rel="canonical" href={window.location.origin + path.replace(/\/$/, '')} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={review(status) + ' · ' + summary} />
      <header className="relative isolate overflow-hidden bg-primary text-white">
        <ResponsiveImage
          key={image}
          src={image}
          alt=""
          fetchPriority="high"
          className="absolute inset-0 -z-20 size-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/25 to-black/55" />
        <Container className="flex min-h-[440px] flex-col justify-between gap-28 py-7 sm:min-h-[520px] lg:min-h-[580px]">
          <div className="[&_ol]:text-white">
            <Breadcrumbs
              items={[
                { label: 'Destinations', href: '/destinations' },
                ...(parent ? [parent] : []),
                { label: name },
              ]}
            />
          </div>
          <div>
            <p className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[.16em]">
              <MapPin size={16} aria-hidden />
              {area} · {review(status)}
            </p>
            <h1 className="my-4 break-words font-heading text-5xl font-bold leading-tight sm:text-7xl lg:text-8xl">
              {name}
            </h1>
            <p className="max-w-2xl text-lg leading-relaxed text-white/95">{summary}</p>
            <p className="mt-5 text-xs text-white/85 sm:text-right">
              <MediaCredit src={image} fallback={credit} />
            </p>
          </div>
        </Container>
      </header>
      <nav
        aria-label="Guide sections"
        className="sticky top-[72px] z-30 border-b border-primary/15 bg-background shadow-sm"
      >
        <Container className="flex gap-5 overflow-x-auto lg:gap-8">
          {sections.map((section) => (
            <a
              key={section}
              className="shrink-0 py-4 text-sm font-semibold text-primary hover:underline focus-visible:-outline-offset-4"
              href={'#' + section.toLowerCase()}
            >
              {section}
            </a>
          ))}
        </Container>
      </nav>
    </>
  );
}

export function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id.toLowerCase()}
      aria-labelledby={id + '-heading'}
      tabIndex={-1}
      className="min-w-0 scroll-mt-36 border-b border-primary/15 py-10 sm:py-14"
    >
      <p className="mb-2 text-xs font-bold uppercase tracking-[.18em] text-primary">{id}</p>
      <h2 id={id + '-heading'} className="mb-6 font-heading text-3xl font-bold sm:text-4xl">
        {title}
      </h2>
      {children}
    </section>
  );
}
export function Related({
  items,
  base,
}: {
  items: { name: string; slug: string; verificationStatus: VerificationStatus }[];
  base: string;
}) {
  return items.length ? (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <Link
          to={base + '/' + item.slug}
          key={item.slug}
          className="flex items-center justify-between gap-2 rounded-2xl bg-primary p-6 text-white hover:bg-primary/90"
        >
          <span>
            <span className="block text-xs">{review(item.verificationStatus)}</span>
            <span className="font-heading text-2xl">{item.name}</span>
          </span>
          <ArrowUpRight aria-hidden />
        </Link>
      ))}
    </div>
  ) : (
    <p>No related guides yet.</p>
  );
}
export function Dishes({
  items,
}: {
  items: { name: string; slug: string; verificationStatus: VerificationStatus }[];
}) {
  return items.length ? (
    <ol className="grid gap-x-10 sm:grid-cols-2">
      {items.slice(0, 10).map((dish, i) => (
        <li key={dish.slug}>
          <Link
            className="flex items-center gap-4 border-b border-primary/10 py-4 hover:underline"
            to={'/food/' + dish.slug}
          >
            <span className="font-heading text-xl text-primary/70">
              {String(i + 1).padStart(2, '0')}
            </span>
            <span className="min-w-0 flex-1 font-semibold">
              {dish.name}
              <small className="block font-normal text-text/70">
                {review(dish.verificationStatus)}
              </small>
            </span>
            <ArrowUpRight size={18} aria-hidden />
          </Link>
        </li>
      ))}
    </ol>
  ) : (
    <p>No dishes have been added yet.</p>
  );
}
