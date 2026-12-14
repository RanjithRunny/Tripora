import { ArrowUpRight } from 'lucide-react';
import { Card } from '@/components/ui/Card';

export function CountryCard({
  name,
  region,
  image,
}: {
  name: string;
  region: string;
  image: string;
}) {
  return (
    <Card className="group overflow-hidden">
      <img
        src={image}
        alt=""
        loading="lazy"
        className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
      />
      <div className="flex items-end justify-between p-5">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-primary/60">{region}</p>
          <h3 className="mt-1 font-heading text-2xl font-bold">{name}</h3>
        </div>
        <ArrowUpRight aria-hidden="true" className="size-5 text-accent" />
      </div>
    </Card>
  );
}
