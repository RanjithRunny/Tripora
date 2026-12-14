import { Card } from '@/components/ui/Card';

export function DishCard({
  name,
  description,
  image,
}: {
  name: string;
  description: string;
  image: string;
}) {
  return (
    <Card className="overflow-hidden">
      <img src={image} alt="" loading="lazy" className="aspect-[16/10] w-full object-cover" />
      <div className="p-4">
        <h3 className="font-heading text-lg font-bold">{name}</h3>
        <p className="mt-1 text-sm leading-6 text-text/70">{description}</p>
      </div>
    </Card>
  );
}
