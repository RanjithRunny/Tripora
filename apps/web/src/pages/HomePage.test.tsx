import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { HomePage } from '@/pages/HomePage';

describe('HomePage', () => {
  it('renders the primary GlobeTales heading and eleven-country section', () => {
    render(
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>,
    );
    expect(screen.getByRole('heading', { name: 'The world is waiting for you.' })).toBeVisible();
    expect(screen.getByRole('heading', { name: 'Choose a corner of the world' })).toBeVisible();
    expect(screen.getAllByText('India').length).toBeGreaterThan(0);
  });
});
