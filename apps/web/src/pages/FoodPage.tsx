import { useQuery } from '@apollo/client/react';
import { FoodsDocument, DishDetailDocument } from '@/graphql/generated';
import { QueryFeedback } from '@/graphql/feedback';
import { cover } from '@/graphql/images';
import { Link, useParams } from 'react-router-dom';
import { Container } from '@/components/layout/Container';
import { Badge } from '@/components/ui/Badge';
import { DishCard } from '@/components/travel/DishCard';
import { EmptyState } from '@/components/feedback/EmptyState';

export function FoodPage() {
  const { dishSlug } = useParams();
  const list = useQuery(FoodsDocument, { skip: !!dishSlug });
  const detail = useQuery(DishDetailDocument, {
    skip: !dishSlug,
    variables: { slug: dishSlug ?? '' },
  });
  const result = dishSlug ? detail : list;
  if (result.loading || result.error) return <QueryFeedback {...result} />;
  if (dishSlug) {
    const dish = detail.data?.dish;
    if (!dish)
      return (
        <Container className="py-16">
          <EmptyState title="Dish not found" description="This dish is not in the catalogue." />
        </Container>
      );
    return (
      <Container className="py-10 sm:py-14">
        <Badge>{dish.verificationStatus}</Badge>
        <h1 className="mt-5 font-heading text-4xl font-bold">{dish.name}</h1>
        <p className="mt-3 text-lg text-text/70">{dish.description}</p>
        <img
          src={cover(dish, 'dish')}
          alt=""
          loading="lazy"
          className="mt-8 aspect-[16/9] w-full rounded-[var(--radius-lg)] object-cover"
        />
      </Container>
    );
  }
  return (
    <Container className="py-10 sm:py-14">
      <Badge>Demonstration dishes</Badge>
      <h1 className="mt-5 font-heading text-4xl font-bold sm:text-5xl">Discover local flavours</h1>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {list.data?.dishes.map((dish) => (
          <Link key={dish.slug} to={`/food/${dish.slug}`}>
            <DishCard name={dish.name} description={dish.description} image={cover(dish, 'dish')} />
          </Link>
        ))}
      </div>
    </Container>
  );
}
