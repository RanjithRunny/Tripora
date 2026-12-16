import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Card } from '@/components/ui/Card';
import { DestinationImage } from '@/components/travel/ResponsiveImage';

export function CountryCard({
  name,
  region,
  image,
  href,
}: {
  name: string;
  region: string;
  image: string;
  href?: string;
}) {
  const content = (
    <>
      <DestinationImage
        src={image}

        className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
      />
      <div className="flex items-end justify-between p-5">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-primary/85">{region}</p>
          <h3 className="mt-1 font-heading text-2xl font-bold">{name}</h3>
        </div>
        <ArrowUpRight aria-hidden="true" className="size-5 text-accent" />
      </div>
    </>
  );

  return (
    <Card className="group overflow-hidden">
      {href ? (
        <Link
          className="block focus-visible:outline-offset-[-4px]"
          to={href}
          aria-label={`Explore ${name}`}
        >
          {content}
        </Link>
      ) : (
        content
      )}
    </Card>
  );
}
