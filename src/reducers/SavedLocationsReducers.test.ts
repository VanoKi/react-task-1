import type { SavedLocation } from '../types/types.ts';
import { SavedLocationsReducers } from './SavedLocationsReducers.ts';

it('adds a location to an empty list', () => {
  const initial: SavedLocation[] = [];
  const location: SavedLocation = {
    id: '1',
    name: 'Location 1',
    latitude: 0,
    longitude: 0,
    units: 'metric',
    status: 'loading',
  };

  const result = SavedLocationsReducers(initial, {
    type: 'ADD_SAVED_LOCATION',
    payload: location,
  });

  expect(result).toEqual([location]);
});

it('adds a location to the list', () => {
  const initial: SavedLocation[] = [
    { name: 'Riga', id: '0', latitude: 0, longitude: 0, units: 'metric', status: 'loading' },
  ];
  const location: SavedLocation = {
    id: '1',
    name: 'Location 1',
    latitude: 0,
    longitude: 0,
    units: 'metric',
    status: 'loading',
  };

  const result = SavedLocationsReducers(initial, {
    type: 'ADD_SAVED_LOCATION',
    payload: location,
  });

  expect(result).toEqual([location, initial[0]]);
});

it('removes a location by id', () => {
  const first: SavedLocation = {
    name: 'Riga',
    id: '0',
    latitude: 0,
    longitude: 0,
    units: 'metric',
    status: 'loading',
  };
  const second: SavedLocation = {
    name: 'Roma',
    id: '1',
    latitude: 0,
    longitude: 0,
    units: 'metric',
    status: 'loading',
  };
  const initial = [first, second];

  const result = SavedLocationsReducers(initial, {
    type: 'REMOVE_SAVED_LOCATION',
    payload: first,
  });

  expect(result).toEqual([second]);
});

it('check the refetch', () => {
  const first: SavedLocation = {
    name: 'Riga',
    id: '0',
    latitude: 0,
    longitude: 0,
    units: 'metric',
    status: 'success',
  };
  const second: SavedLocation = {
    name: 'Roma',
    id: '1',
    latitude: 0,
    longitude: 0,
    units: 'metric',
    status: 'success',
  };
  const initial = [first, second];

  const result = SavedLocationsReducers(initial, {
    type: 'REFETCH_LOCATION',
    payload: first,
  });

  expect(result).toEqual([{ ...first, status: 'loading' }, second]);
});

it('check the update', () => {
  const first: SavedLocation = {
    name: 'Riga',
    id: '0',
    latitude: 0,
    longitude: 0,
    units: 'metric',
    status: 'success',
  };
  const second: SavedLocation = {
    name: 'Roma',
    id: '1',
    latitude: 0,
    longitude: 0,
    units: 'metric',
    status: 'success',
  };
  const initial = [first, second];

  const result = SavedLocationsReducers(initial, {
    type: 'UPDATE_LOCATION',
    payload: {
      id: first.id,
      weather: { tempC: 12, code: 1, fetchedAt: 123 },
    },
  });

  expect(result).toEqual([
    { ...first, status: 'success', weather: { tempC: 12, code: 1, fetchedAt: 123 } },
    second,
  ]);
});

it('sets the location error', () => {
  const first: SavedLocation = {
    name: 'Riga',
    id: '0',
    latitude: 0,
    longitude: 0,
    units: 'metric',
    status: 'success',
  };
  const second: SavedLocation = {
    name: 'Roma',
    id: '1',
    latitude: 0,
    longitude: 0,
    units: 'metric',
    status: 'success',
  };
  const initial = [first, second];
  const result = SavedLocationsReducers(initial, {
    type: 'WEATHER_ERROR',
    payload: {
      id: first.id,
      error: 'Could not load weather',
    },
  });

  expect(result).toEqual([
    {
      ...first,
      status: 'error',
      error: 'Could not load weather',
    },
    second,
  ]);
});
