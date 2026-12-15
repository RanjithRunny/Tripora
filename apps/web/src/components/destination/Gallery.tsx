import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Expand, X } from 'lucide-react';
import { ResponsiveImage } from '@/components/travel/ResponsiveImage';
import { Button } from '@/components/ui/Button';
import { approved } from '@/graphql/images';
import { MediaCredit } from '@/components/cuisine/MediaCredit';
import type { PhotoFragment } from '@/graphql/generated';

type Picture = { src: string; alt: string; credit: string };
export function pictures(
  media: PhotoFragment[],
  countrySlug: string,
  citySlug?: string,
): Picture[] {
  const photos = approved(media);
  if (photos.length) return photos;
  if (countrySlug === 'japan') {
    const credit = 'AI-generated illustration';
    const street = {
      src: '/guides/kyoto.jpg',
      alt: 'Lanterns lining a lane below a pagoda at dusk',
      credit,
    };
    const studio = {
      src: '/guides/pottery.jpg',
      alt: 'A potter shaping a bowl in a sunlit studio',
      credit,
    };
    const skyline = {
      src: '/guides/tokyo.jpg',
      alt: 'An illuminated tower above city rooftops',
      credit,
    };
    return citySlug === 'tokyo' ? [skyline, studio, street] : [street, studio, skyline];
  }
  return [];
}

export function Gallery({ photos }: { photos: Picture[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const [index, setIndex] = useState(0);
  const active = photos[index] ?? photos[0];
  if (!active) return <p>No photographs available for this guide.</p>;
  const move = (amount: number) => setIndex((i) => (i + amount + photos.length) % photos.length);
  return (
    <>
      <div
        className={
          photos.length === 1
            ? 'grid grid-cols-2 max-w-3xl gap-3'
            : 'grid grid-cols-2 gap-3 md:grid-cols-3'
        }
      >
        {photos.map((photo, i) => (
          <button
            type="button"
            key={photo.src}
            aria-label={'Open photo ' + (i + 1) + ': ' + photo.alt}
            onClick={(event) => {
              opener.current = event.currentTarget;
              setIndex(i);
              dialog.current?.showModal();
            }}
            className={
              'group relative overflow-hidden rounded-2xl bg-primary ' +
              (i === 0
                ? 'col-span-2 aspect-[16/9] md:row-span-2 md:min-h-64 md:aspect-auto md:h-full'
                : 'aspect-[4/3]')
            }
          >
            <ResponsiveImage
              src={photo.src}
              alt={photo.alt}
              loading="lazy"
              className="absolute inset-0 size-full object-cover transition-transform group-hover:scale-105"
            />
            <Expand
              className="absolute right-2 top-2 rounded-full bg-black/65 p-2 text-white"
              size={38}
              aria-hidden
            />
            <span className="absolute inset-x-0 bottom-0 bg-black/65 p-2 text-left text-xs text-white">
              {photo.credit}
            </span>
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        aria-label="Photo viewer"
        className="fixed inset-0 m-auto w-[94vw] max-w-5xl rounded-2xl bg-text p-3 text-white backdrop:bg-black/85"
        onClose={() => opener.current?.focus()}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') move(-1);
          if (e.key === 'ArrowRight') move(1);
        }}
      >
        <div className="mb-2 flex items-center justify-between">
          <p aria-live="polite">
            Photo {index + 1} of {photos.length}
          </p>
          <Button aria-label="Close photo viewer" onClick={() => dialog.current?.close()}>
            <X />
          </Button>
        </div>
        <ResponsiveImage
          sizes="95vw"
          key={active.src}
          alt={active.alt}
          src={active.src}
          loading="lazy"
          className="h-[60vh] w-full object-contain"
        />
        <div className="mt-3 flex items-center justify-between gap-2 [&_button]:px-3">
          <Button aria-label="Previous photo" disabled={photos.length < 2} onClick={() => move(-1)}>
            <ArrowLeft />
          </Button>
          <p className="min-w-0 break-words text-center text-xs">
            <MediaCredit src={active.src} fallback={active.credit} />
          </p>
          <Button aria-label="Next photo" disabled={photos.length < 2} onClick={() => move(1)}>
            <ArrowRight />
          </Button>
        </div>
      </dialog>
    </>
  );
}
