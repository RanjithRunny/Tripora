import { Container } from '@/components/layout/Container';
import { EmptyState } from '@/components/feedback/EmptyState';

export function NotFoundPage() {
  return (
    <Container className="py-16">
      <EmptyState
        title="Destination not found"
        description="This foundation route is not available. Use the design system showcase to explore the component library."
      />
    </Container>
  );
}
