import { useState, type ImgHTMLAttributes } from 'react';
import { byUrl } from '@/graphql/images';

export function ResponsiveImage({
  fallback = '/placeholders/destination.svg',
  alt,
  src,
  srcSet,
  sizes,
  ...props
}: ImgHTMLAttributes<HTMLImageElement> & { fallback?: string }) {
  const [failed, setFailed] = useState<string>();
  const asset = src ? byUrl.get(src) : undefined;
  const missing = !src || failed === src;
  return (
    <img
      {...props}
      alt={missing ? '' : (alt ?? asset?.alt ?? '')}
      src={missing ? fallback : src}
      srcSet={missing ? undefined : (asset?.srcSet ?? srcSet)}
      sizes={sizes ?? '(min-width: 1024px) 50vw, 100vw'}
      decoding="async"
      onError={() => {
        if (!missing) setFailed(src);
      }}
    />
  );
}

export function DestinationImage({ src, className }: { src: string; className: string }) {
  return (
    <div className="relative overflow-hidden">
      <ResponsiveImage
        src={src}
        alt=""
        className={className}
        sizes="(min-width: 1280px) 420px, (min-width: 768px) 50vw, 100vw"
        loading="lazy"
      />
      {src.startsWith('/destinations-art/') && (
        <span className="pointer-events-none absolute bottom-2 left-2 rounded-md bg-black/65 px-2 py-1 text-[11px] leading-none text-white">
          AI illustration
        </span>
      )}
    </div>
  );
}
