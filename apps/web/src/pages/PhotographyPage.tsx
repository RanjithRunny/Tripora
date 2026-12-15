import { Gallery } from '@/components/destination/Gallery';
import { Container } from '@/components/layout/Container';
import { collection } from '@/graphql/images';
import { MediaCredit } from '@/components/cuisine/MediaCredit';
export function PhotographyPage() {
  return (
    <Container className="space-y-8 py-12">
      <h1 className="font-heading text-4xl">Photography credits</h1>
      <p>
        These Wikimedia Commons photographs were resized and converted to WebP. Follow the
        photographer and licence links for the original file records and terms.
      </p>
      {['destination', 'culture', 'people', 'food'].map((kind) => {
        const photos = collection.filter((p) => p.kind === kind);
        return (
          <section key={kind}>
            <h2 className="mb-4 font-heading text-3xl capitalize">{kind}</h2>
            <Gallery photos={photos} />
            <ul className="mt-4 space-y-2">
              {photos.map((p) => (
                <li key={p.id}>
                  {p.alt} · <MediaCredit src={p.src} />
                </li>
              ))}
            </ul>
          </section>
        );
      })}
      <p>
        Labelled AI illustrations and local placeholder graphics are separate from this collection.
      </p>
    </Container>
  );
}
