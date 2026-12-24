import { render, screen, fireEvent } from '@testing-library/react';
import { App } from './App';
import { MemoryRouter } from 'react-router';
import { vi } from 'vitest';
import { fetchProducts } from './api/products.ts';

vi.mock('./api/products.ts', () => ({
  fetchProducts: vi.fn(),
}));

// Smoke test — proves the Vitest + RTL + jsdom + jest-dom setup works.
// Replace / expand with real behavior tests as you build the app (see TASK.md, Feature 8).
describe('App', () => {
  it('renders product returned by API', async () => {
    vi.mocked(fetchProducts).mockResolvedValue({
      products: [
        {
          id: 1,
          title: 'Test phone',
          description: 'Phone for test',
          price: 99,
          thumbnail: '/test-phone.png',
        },
      ],
      total: 1,
      skip: 0,
      limit: 10,
    });

    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>,
    );
    expect(await screen.findByRole('heading', { name: 'Test phone' })).toBeInTheDocument();
  });

  it('shows details for the product ID in the route', async () => {
    const product = {
      id: 1,
      title: 'Test phone',
      description: 'Phone for test',
      price: 99,
      thumbnail: '/test-phone.png',
    };

    vi.mocked(fetchProducts).mockResolvedValue({
      products: [product],
      total: 1,
      skip: 0,
      limit: 10,
    });

    render(
      <MemoryRouter initialEntries={['/products/1?page=1']}>
        <App />
      </MemoryRouter>,
    );

    expect(await screen.findByRole('link', { name: 'Close details' })).toBeInTheDocument();
  });

  it('loads the next catalog page', async () => {
    vi.mocked(fetchProducts).mockClear();
    vi.mocked(fetchProducts).mockResolvedValue({
      products: [
        {
          id: 1,
          title: 'Test phone',
          description: 'Phone for test',
          price: 99,
          thumbnail: '/test-phone.png',
        },
      ],
      total: 11,
      skip: 0,
      limit: 10,
    });

    render(
      <MemoryRouter initialEntries={['/?page=1']}>
        <App />
      </MemoryRouter>,
    );

    expect(await screen.findByText('Page 1 of 2')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Next' }));

    expect(await screen.findByText('Page 2 of 2')).toBeInTheDocument();
    expect(fetchProducts).toHaveBeenLastCalledWith(10, 10, '', expect.any(AbortSignal));
  });

  it('shows the 404 page for an unknown URL', () => {
    render(
      <MemoryRouter initialEntries={['/missing-page']}>
        <App />
      </MemoryRouter>,
    );

    expect(screen.getByRole('heading', { name: 'Page Not Found' })).toBeInTheDocument();

    expect(screen.getByRole('link', { name: 'Go to Catalog' })).toHaveAttribute('href', '/');
  });

  it('shows author information and course link on the About page', () => {
    render(
      <MemoryRouter initialEntries={['/about']}>
        <App />
      </MemoryRouter>,
    );

    expect(screen.getByRole('heading', { name: 'About this project' })).toBeInTheDocument();

    expect(screen.getByRole('link', { name: 'GitHub profile' })).toHaveAttribute(
      'href',
      'https://github.com/VanoKi',
    );

    expect(screen.getByRole('link', { name: 'RS School React course' })).toHaveAttribute(
      'href',
      'https://rs.school/courses/reactjs',
    );
  });
});
