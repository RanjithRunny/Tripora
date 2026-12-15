import { useState, type ImgHTMLAttributes } from 'react';

export function ResponsiveImage({
  fallback = '/placeholders/destination.svg',
  alt,
  ...props
}: ImgHTMLAttributes<HTMLImageElement> & { fallback?: string }) {
  const [src, setSrc] = useState(props.src);
  return (
    <img
      {...props}
      alt={alt}
      src={src}
      onError={() => {
        if (src !== fallback) setSrc(fallback);
      }}
    />
  );
}
