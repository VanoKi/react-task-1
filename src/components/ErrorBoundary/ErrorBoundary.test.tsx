import { fireEvent, render, screen } from '@testing-library/react';
import { ErrorBoundary } from './ErrorBoundary';
import type { ReactNode } from 'react';
import { WeatherCard } from '../WeatherCard/WeatherCard';
import type { SavedLocation } from '../../types/types';

function BrokenChild(): ReactNode {
  throw new Error('test error');
}

it('shows fallback when a child throws', () => {
  vi.spyOn(console, 'error').mockImplementation(() => {});

  render(
    <ErrorBoundary onRetry={vi.fn()}>
      <BrokenChild />
    </ErrorBoundary>,
  );

  expect(screen.getByRole('button', { name: /error occurred/i })).toBeInTheDocument();

  vi.restoreAllMocks();
});

it('calls onRetry when the fallback is clicked', () => {
  vi.spyOn(console, 'error').mockImplementation(() => {});
  const onRetry = vi.fn();

  render(
    <ErrorBoundary onRetry={onRetry}>
      <BrokenChild />
    </ErrorBoundary>,
  );

  fireEvent.click(screen.getByRole('button', { name: /error occurred/i }));

  expect(onRetry).toHaveBeenCalledOnce();
  vi.restoreAllMocks();
});

it('shows the boundary fallback when Test Error is clicked', () => {
  vi.spyOn(console, 'error').mockImplementation(() => {});

  const location: SavedLocation = {
    id: 'minsk',
    name: 'Minsk',
    latitude: 53.9,
    longitude: 27.56,
    units: 'metric',
    status: 'success',
  };

  render(
    <ErrorBoundary onRetry={vi.fn()}>
      <WeatherCard
        data={location}
        isPreview={false}
        removeCard={vi.fn()}
        refetchLocation={vi.fn()}
      />
    </ErrorBoundary>,
  );

  fireEvent.click(screen.getByRole('button', { name: 'Test Error' }));

  expect(screen.getByRole('button', { name: /error occurred/i })).toBeInTheDocument();

  vi.restoreAllMocks();
});
