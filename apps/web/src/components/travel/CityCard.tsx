import { ResponsiveImage } from './ResponsiveImage';
import { Card } from '@/components/ui/Card';

export function CityCard({
  name,
  country,
  image,
}: {
  name: string;
  country: string;
  image: string;
}) {
  return (
    <Card className="overflow-hidden">
      <ResponsiveImage
        src={image}
        alt=""
        loading="lazy"
        className="aspect-[5/4] w-full object-cover"
      />
      <div className="p-5">
        <p className="text-xs text-primary/60">{country}</p>
        <h3 className="mt-1 font-heading text-xl font-bold">{name}</h3>
      </div>
    </Card>
  );
}
