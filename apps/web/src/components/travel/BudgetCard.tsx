import { Card } from '@/components/ui/Card';

export function BudgetCard({ accommodation, food }: { accommodation: string; food: string }) {
  return (
    <Card className="p-5">
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary/60">
        Estimated daily budget
      </p>
      <div className="mt-4 grid grid-cols-2 gap-4">
        <div>
          <span className="text-sm text-text/60">Accommodation</span>
          <strong className="mt-1 block text-lg">{accommodation}</strong>
        </div>
        <div>
          <span className="text-sm text-text/60">Food</span>
          <strong className="mt-1 block text-lg">{food}</strong>
        </div>
      </div>
      <p className="mt-4 text-xs text-text/55">
        Estimated, accommodation and food only. Excludes flights, transport, attractions, visas,
        insurance and shopping.
      </p>
    </Card>
  );
}
