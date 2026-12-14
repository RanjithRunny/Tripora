import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Button } from '@/components/ui/Button';

describe('Button', () => {
  it('renders an accessible button control', () => {
    render(<Button>Explore</Button>);
    expect(screen.getByRole('button', { name: 'Explore' })).toBeEnabled();
  });
});
