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
