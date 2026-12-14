export function ImageGallery({ images }: { images: Array<{ src: string; alt: string }> }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {images.map((image, index) => (
        <img
          key={image.src}
          src={image.src}
          alt={image.alt}
          loading={index === 0 ? 'eager' : 'lazy'}
          className="aspect-[4/3] w-full rounded-[var(--radius-lg)] object-cover"
        />
      ))}
    </div>
  );
}
