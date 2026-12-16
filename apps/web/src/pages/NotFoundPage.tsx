import { Container } from '@/components/layout/Container';
import { EmptyState } from '@/components/feedback/EmptyState';

export function NotFoundPage() {
  return (
    <Container className="py-16">
      <EmptyState
        title="Destination not found"
        description="Check the address or use the navigation to explore destinations."
      />
    </Container>
  );
}
