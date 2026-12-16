import { Container } from '@/components/layout/Container';
import { Badge } from '@/components/ui/Badge';
export function AboutPage() {
  return (
    <Container className="py-10 sm:py-14">
      <Badge>About GlobeTales</Badge>
      <h1 className="mt-5 max-w-3xl font-heading text-4xl font-bold sm:text-5xl">
        Every destination has a story.
      </h1>
      <p className="mt-5 max-w-2xl text-lg leading-8 text-text/70">
        GlobeTales is being built as a respectful, editorial travel discovery platform. The
        catalogue uses demonstration data. City guides, seasonal stories and budget planning still
        include illustrative content.
      </p>
    </Container>
  );
}
