import { CloudSun } from 'lucide-react';
import { Card } from '@/components/ui/Card';

export function WeatherCard({
  temperature,
  condition,
  label,
}: {
  temperature: string;
  condition: string;
  label: string;
}) {
  return (
    <Card className="flex items-center gap-4 p-5">
      <div className="grid size-12 place-items-center rounded-full bg-accent/20 text-primary">
        <CloudSun aria-hidden="true" />
      </div>
      <div>
        <p className="text-xs uppercase tracking-[0.14em] text-primary/60">{label}</p>
        <p className="mt-1 text-2xl font-bold">{temperature}</p>
        <p className="text-sm text-text/65">{condition}</p>
      </div>
    </Card>
  );
}
