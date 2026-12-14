import { Check, Minus } from 'lucide-react';
import { Card } from '@/components/ui/Card';

export function ProsConsCard({ pros, cons }: { pros: string[]; cons: string[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Card className="p-5">
        <h3 className="font-heading text-lg font-bold">Advantages</h3>
        {pros.map((item) => (
          <p key={item} className="mt-3 flex gap-2 text-sm">
            <Check className="mt-0.5 size-4 shrink-0 text-primary" />
            {item}
          </p>
        ))}
      </Card>
      <Card className="p-5">
        <h3 className="font-heading text-lg font-bold">Considerations</h3>
        {cons.map((item) => (
          <p key={item} className="mt-3 flex gap-2 text-sm">
            <Minus className="mt-0.5 size-4 shrink-0 text-accent" />
            {item}
          </p>
        ))}
      </Card>
    </div>
  );
}
