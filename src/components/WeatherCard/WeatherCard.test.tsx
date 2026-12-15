import { fireEvent, render, screen } from '@testing-library/react';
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

it('shows a loading message while weather is loading', () => {
  const location: SavedLocation = {
    id: 'minsk',
    name: 'Minsk',
    latitude: 53.9,
    longitude: 27.56,
    units: 'metric',
    status: 'loading',
  };

  render(
    <WeatherCard
      data={location}
      isPreview={false}
      removeCard={vi.fn()}
      refetchLocation={vi.fn()}
    />,
  );

  expect(screen.getByText('Loading...')).toBeInTheDocument();
});

it('shows the error message when weather loading fails', () => {
  const location: SavedLocation = {
    id: 'minsk',
    name: 'Minsk',
    latitude: 53.9,
    longitude: 27.56,
    units: 'metric',
    status: 'error',
    error: 'Could not load weather',
  };

  render(
    <WeatherCard
      data={location}
      isPreview={false}
      removeCard={vi.fn()}
      refetchLocation={vi.fn()}
    />,
  );

  expect(screen.getByText('Error: Could not load weather')).toBeInTheDocument();
});

it('calls onAdd with the location when Add to list is clicked', () => {
  const location: SavedLocation = {
    id: 'minsk',
    name: 'Minsk',
    latitude: 53.9,
    longitude: 27.56,
    units: 'metric',
    status: 'success',
  };
  const onAdd = vi.fn();

  render(
    <WeatherCard
      data={location}
      isPreview={true}
      onAdd={onAdd}
      removeCard={vi.fn()}
      refetchLocation={vi.fn()}
    />,
  );

  fireEvent.click(screen.getByRole('button', { name: /add to list/i }));

  expect(onAdd).toHaveBeenCalledWith(location);
});

it('calls removesCard with the location when remove to list is clicked', () => {
  const location: SavedLocation = {
    id: 'minsk',
    name: 'Minsk',
    latitude: 53.9,
    longitude: 27.56,
    units: 'metric',
    status: 'success',
  };
  const removeCard = vi.fn();

  render(
    <WeatherCard
      data={location}
      isPreview={false}
      onAdd={vi.fn()}
      removeCard={removeCard}
      refetchLocation={vi.fn()}
    />,
  );

  fireEvent.click(screen.getByRole('button', { name: /X/i }));

  expect(removeCard).toHaveBeenCalledWith(location);
});

it('calls refetchLocation with the location when refresh is clicked', () => {
  const location: SavedLocation = {
    id: 'minsk',
    name: 'Minsk',
    latitude: 53.9,
    longitude: 27.56,
    units: 'metric',
    status: 'success',
  };
  const refetchLocation = vi.fn();

  render(
    <WeatherCard
      data={location}
      isPreview={false}
      onAdd={vi.fn()}
      removeCard={vi.fn()}
      refetchLocation={refetchLocation}
    />,
  );

  fireEvent.click(screen.getByRole('button', { name: 'O' }));

  expect(refetchLocation).toHaveBeenCalledWith(location);
});
