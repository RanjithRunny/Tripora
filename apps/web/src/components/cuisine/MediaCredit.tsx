import { byUrl } from '@/graphql/images';
export function MediaCredit({ src, fallback }: { src: string; fallback?: string }) {
  const p = byUrl.get(src);
  return p ? (
    <span className="text-xs leading-relaxed">
      <a className="underline underline-offset-2" href={p.source}>
        {p.author} · Wikimedia Commons
      </a>{' '}
      ·{' '}
      <a className="underline underline-offset-2" href={p.licenceUrl}>
        {p.licence}
      </a>{' '}
      <span>· Resized WebP</span>
    </span>
  ) : (
    <>{fallback}</>
  );
}
