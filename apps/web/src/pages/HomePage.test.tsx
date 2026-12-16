import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { MockedProvider } from '@apollo/client/testing/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it } from 'vitest';
import { HomePage } from '@/pages/HomePage';
import { DestinationsPage } from './DestinationsPage';
import { HomeDocument, CatalogueDocument } from '@/graphql/generated';
afterEach(cleanup);
const request = { query: HomeDocument };
const success = {
  request,
  result: {
    data: {
      countries: [
        {
          __typename: 'Country',
          id: '1',
          slug: 'india',
          name: 'India',
          continent: 'Asia',
          verificationStatus: 'DEMONSTRATION',
          images: [],
        },
      ],
      cities: [],
      dishes: [],
    },
  },
};
describe('GraphQL discovery', () => {
  it('shows the homepage and database countries', async () => {
    render(
      <MockedProvider mocks={[success]}>
        <MemoryRouter>
          <HomePage />
        </MemoryRouter>
      </MockedProvider>,
    );
    expect(screen.getByRole('heading', { name: 'The world is waiting for you.' })).toBeVisible();
    expect((await screen.findAllByText('India')).length).toBeGreaterThan(0);
  });
  it('recovers after a network error', async () => {
    render(
      <MockedProvider mocks={[{ request, error: new Error('offline') }, success]}>
        <MemoryRouter>
          <HomePage />
        </MemoryRouter>
      </MockedProvider>,
    );
    expect(await screen.findByRole('alert')).toHaveTextContent('unavailable');
    fireEvent.click(screen.getByRole('button', { name: 'Try again' }));
    expect((await screen.findAllByText('India')).length).toBeGreaterThan(0);
  });
  it('does not substitute mock countries on catalogue failure', async () => {
    render(
      <MockedProvider
        mocks={[
          {
            request: { query: CatalogueDocument, variables: { offset: 0 } },
            error: new Error('offline'),
          },
        ]}
      >
        <MemoryRouter>
          <DestinationsPage />
        </MemoryRouter>
      </MockedProvider>,
    );
    expect(await screen.findByRole('alert')).toBeVisible();
    expect(screen.queryByText('India')).toBeNull();
  });
});

it('announces a pending catalogue request', () => {
  render(
    <MockedProvider mocks={[{ ...success, delay: Infinity }]}>
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>
    </MockedProvider>,
  );
  expect(screen.getByRole('status')).toHaveTextContent('Loading travel data');
});
