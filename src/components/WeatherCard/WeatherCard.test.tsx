import { render, screen } from '@testing-library/react';
import { WeatherCard } from './WeatherCard';
import type { SavedLocation } from '../../types/types';

it('shows the temperature in Celsius', () => {
  const location: SavedLocation = {
    id: 'minsk',
    name: 'Minsk',
    latitude: 53.9,
    longitude: 27.56,
    units: 'metric',
    status: 'success',
    weather: { tempC: 12, code: 1, fetchedAt: 123 },
  };

  render(
    <WeatherCard
      data={location}
      isPreview={false}
      removeCard={vi.fn()}
      refetchLocation={vi.fn()}
    />,
  );

  expect(screen.getByText('12')).toBeInTheDocument();
  expect(screen.getByText('12').parentElement).toHaveTextContent('Temperature: 12°C');
});

it('shows the temperature in Fahrenheit', () => {
  const location: SavedLocation = {
    id: 'minsk',
    name: 'Minsk',
    latitude: 53.9,
    longitude: 27.56,
    units: 'imperial',
    status: 'success',
    weather: { tempC: 12, code: 1, fetchedAt: 123 },
  };

  render(
    <WeatherCard
      data={location}
      isPreview={false}
      removeCard={vi.fn()}
      refetchLocation={vi.fn()}
    />,
  );

  expect(screen.getByText('53.6')).toBeInTheDocument();
  expect(screen.getByText('53.6').parentElement).toHaveTextContent('Temperature: 53.6°F');
});
