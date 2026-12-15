import { act, renderHook, waitFor } from '@testing-library/react';
import { findWeather } from '../api/weather.ts';
import type { SavedLocation } from '../types/types.ts';
import { useWeatherLoader } from './useWeatherLoader.ts';

vi.mock('../api/weather.ts', () => ({
  findWeather: vi.fn(),
}));

const setLoading = vi.fn();

beforeEach(() => {
  vi.mocked(findWeather).mockReset();
  setLoading.mockReset();
});

const location: SavedLocation = {
  id: 'minsk-1',
  name: 'Minsk',
  latitude: 53.9,
  longitude: 27.56,
  country: 'Belarus',
  units: 'metric',
  status: 'loading',
};

it('does not request weather when no saved location is loading', () => {
  const dispatch = vi.fn();
  const setPreview = vi.fn();

  renderHook(() =>
    useWeatherLoader({
      savedLocations: [{ ...location, status: 'success' }],
      dispatch,
      preview: null,
      setPreview,
      setLoading,
    }),
  );

  expect(findWeather).not.toHaveBeenCalled();
  expect(dispatch).not.toHaveBeenCalled();
});

it('dispatches updated weather for a loading saved location', async () => {
  vi.mocked(findWeather).mockResolvedValue({
    temperature: 18.5,
    weather_code: 3,
    units: 'metric',
    name: 'Minsk',
    latitude: 53.9,
    longitude: 27.56,
  });
  const dispatch = vi.fn();

  renderHook(() =>
    useWeatherLoader({
      savedLocations: [location],
      dispatch,
      preview: null,
      setPreview: vi.fn(),
      setLoading,
    }),
  );

  await waitFor(() => expect(dispatch).toHaveBeenCalledOnce());
  expect(findWeather).toHaveBeenCalledWith({ location, units: 'metric' });
  expect(dispatch.mock.calls[0][0]).toEqual({
    type: 'UPDATE_LOCATION',
    payload: {
      id: location.id,
      weather: { tempC: 18.5, code: 3, fetchedAt: expect.any(Number) },
    },
  });
});

it('converts an imperial temperature to Celsius', async () => {
  const imperialLocation = { ...location, units: 'imperial' as const };
  vi.mocked(findWeather).mockResolvedValue({
    temperature: 68,
    weather_code: 1,
    units: 'imperial',
    name: 'Minsk',
    latitude: 53.9,
    longitude: 27.56,
  });
  const dispatch = vi.fn();

  renderHook(() =>
    useWeatherLoader({
      savedLocations: [imperialLocation],
      dispatch,
      preview: null,
      setPreview: vi.fn(),
      setLoading,
    }),
  );

  await waitFor(() => expect(dispatch).toHaveBeenCalledOnce());
  expect(dispatch.mock.calls[0][0]).toEqual({
    type: 'UPDATE_LOCATION',
    payload: {
      id: location.id,
      weather: { tempC: 20, code: 1, fetchedAt: expect.any(Number) },
    },
  });
});

it('dispatches a weather error when loading a saved location fails', async () => {
  vi.mocked(findWeather).mockRejectedValue(new Error('network error'));
  const dispatch = vi.fn();

  renderHook(() =>
    useWeatherLoader({
      savedLocations: [location],
      dispatch,
      preview: null,
      setPreview: vi.fn(),
      setLoading,
    }),
  );

  await waitFor(() =>
    expect(dispatch.mock.calls[0][0]).toEqual({
      type: 'WEATHER_ERROR',
      payload: { id: location.id, error: 'Could not load weather' },
    }),
  );
});

it('loads preview weather and marks the preview successful', async () => {
  const preview = { ...location, id: 'preview-1' };
  vi.mocked(findWeather).mockResolvedValue({
    temperature: 21,
    weather_code: 2,
    units: 'metric',
    name: 'Minsk',
    latitude: 53.9,
    longitude: 27.56,
  });
  const setPreview = vi.fn();

  renderHook(() =>
    useWeatherLoader({ savedLocations: [], dispatch: vi.fn(), preview, setPreview, setLoading }),
  );

  await waitFor(() => expect(setPreview).toHaveBeenCalledOnce());
  expect(setPreview).toHaveBeenCalledWith({
    ...preview,
    status: 'success',
    weather: { tempC: 21, code: 2, fetchedAt: expect.any(Number) },
  });
  expect(setLoading).toHaveBeenCalledWith(false);
});

it('marks a preview as errored when its weather request fails', async () => {
  const preview = { ...location, id: 'preview-1' };
  vi.mocked(findWeather).mockRejectedValue(new Error('network error'));
  const setPreview = vi.fn();
  renderHook(() =>
    useWeatherLoader({ savedLocations: [], dispatch: vi.fn(), preview, setPreview, setLoading }),
  );

  await waitFor(() =>
    expect(setPreview).toHaveBeenCalledWith({
      ...preview,
      status: 'error',
      error: 'Could not load weather',
    }),
  );
  expect(setLoading).toHaveBeenCalledWith(false);
});

it('ignores a preview response after the preview changes', async () => {
  const preview = { ...location, id: 'preview-1' };
  let resolveRequest!: (weather: {
    temperature: number;
    weather_code: number;
    units: 'metric';
    name: string;
    latitude: number;
    longitude: number;
  }) => void;
  vi.mocked(findWeather).mockImplementationOnce(
    () =>
      new Promise((resolve) => {
        resolveRequest = resolve;
      }),
  );
  const setPreview = vi.fn();
  const initialProps: { currentPreview: SavedLocation | null } = { currentPreview: preview };
  const { rerender } = renderHook(
    ({ currentPreview }) =>
      useWeatherLoader({
        savedLocations: [],
        dispatch: vi.fn(),
        preview: currentPreview,
        setPreview,
        setLoading,
      }),
    { initialProps },
  );

  rerender({ currentPreview: null });
  await act(async () => {
    resolveRequest({
      temperature: 21,
      weather_code: 2,
      units: 'metric',
      name: 'Minsk',
      latitude: 53.9,
      longitude: 27.56,
    });
  });

  expect(setPreview).not.toHaveBeenCalled();
  expect(setLoading).not.toHaveBeenCalled();
});
