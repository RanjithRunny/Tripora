import { Link, useParams } from 'react-router-dom';
import { Container } from '@/components/layout/Container';
import { Badge } from '@/components/ui/Badge';
import { DishCard } from '@/components/travel/DishCard';
import { mockDishes } from '@/data/mockDestinations';
import { EmptyState } from '@/components/feedback/EmptyState';

export function FoodPage() {
  const { dishSlug } = useParams();
  if (dishSlug) {
    const dish = mockDishes.find((item) => item.slug === dishSlug);
    if (!dish)
      return (
        <Container className="py-16">
          <EmptyState
            title="Dish not found"
            description="This dish is not in the local mock catalogue."
          />
        </Container>
      );
    return (
      <Container className="py-10 sm:py-14">
        <Badge>Mock dish profile</Badge>
        <h1 className="mt-5 font-heading text-4xl font-bold">{dish.name}</h1>
        <p className="mt-3 text-lg text-text/70">
          {dish.country} · {dish.description}
        </p>
        <img
          src={dish.image}
          alt=""
          loading="lazy"
          className="mt-8 aspect-[16/9] w-full rounded-[var(--radius-lg)] object-cover"
        />
      </Container>
    );
  }
  return (
    <Container className="py-10 sm:py-14">
      <Badge>Local mock catalogue</Badge>
      <h1 className="mt-5 font-heading text-4xl font-bold sm:text-5xl">Discover local flavours</h1>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {mockDishes.map((dish) => (
          <Link key={dish.slug} to={`/food/${dish.slug}`}>
            <DishCard
              name={dish.name}
              description={`${dish.country} · ${dish.description}`}
              image={dish.image}
            />
          </Link>
        ))}
      </div>
    </Container>
  );
}
