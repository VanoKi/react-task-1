import { act, renderHook, waitFor } from '@testing-library/react';
import { findCity } from '../api/geocoding.ts';
import { useCitySearch } from './useCitySearch.ts';

vi.mock('../api/geocoding.ts', () => ({
  findCity: vi.fn(),
}));

const location = {
  name: 'Minsk',
  latitude: 53.9,
  longitude: 27.56,
  country: 'Belarus',
};

beforeEach(() => {
  vi.mocked(findCity).mockReset();
});

it('does not search when value is null', () => {
  const setError = vi.fn();
  const setPreview = vi.fn();
  const setLoading = vi.fn();

  renderHook(() => useCitySearch({ value: null, setError, setPreview, setLoading }));

  expect(findCity).not.toHaveBeenCalled();
  expect(setError).not.toHaveBeenCalled();
  expect(setPreview).not.toHaveBeenCalled();
});

it('searches by city and creates a loading preview with the selected units', async () => {
  vi.mocked(findCity).mockResolvedValue({ status: 'found', location });
  const setError = vi.fn();
  const setPreview = vi.fn();
  const setLoading = vi.fn();

  renderHook(() =>
    useCitySearch({
      value: { city: 'Minsk', units: 'imperial' },
      setError,
      setPreview,
      setLoading,
    }),
  );

  await waitFor(() => expect(setPreview).toHaveBeenCalledOnce());
  expect(findCity).toHaveBeenCalledWith('Minsk');
  expect(setError).toHaveBeenCalledWith(null);
  expect(setPreview).toHaveBeenCalledWith({
    id: expect.any(String),
    ...location,
    units: 'imperial',
    status: 'loading',
  });
});

it('sets an error when the city is not found', async () => {
  vi.mocked(findCity).mockResolvedValue({ status: 'not-found' });
  const setError = vi.fn();
  const setPreview = vi.fn();
  const setLoading = vi.fn();

  renderHook(() =>
    useCitySearch({
      value: { city: 'Atlantis', units: 'metric' },
      setError,
      setPreview,
      setLoading,
    }),
  );

  await waitFor(() =>
    expect(setError).toHaveBeenCalledWith(expect.objectContaining({ message: 'City not found' })),
  );
  expect(setPreview).not.toHaveBeenCalled();
});

it('passes through an error result from geocoding', async () => {
  const apiError = new Error('Failed to fetch city data');
  vi.mocked(findCity).mockResolvedValue({ status: 'error', error: apiError });
  const setError = vi.fn();
  const setPreview = vi.fn();
  const setLoading = vi.fn();

  renderHook(() =>
    useCitySearch({ value: { city: 'Minsk', units: 'metric' }, setError, setPreview, setLoading }),
  );

  await waitFor(() => expect(setError).toHaveBeenCalledWith(apiError));
  expect(setPreview).not.toHaveBeenCalled();
});

it('ignores a pending search after its value changes', async () => {
  let resolveFirst!: (result: { status: 'found'; location: typeof location }) => void;
  vi.mocked(findCity).mockImplementationOnce(
    () =>
      new Promise((resolve) => {
        resolveFirst = resolve;
      }),
  );
  vi.mocked(findCity).mockResolvedValueOnce({
    status: 'found',
    location: { ...location, name: 'Grodno' },
  });
  const setError = vi.fn();
  const setPreview = vi.fn();
  const setLoading = vi.fn();
  const { rerender } = renderHook(
    ({ city }) =>
      useCitySearch({ value: { city, units: 'metric' }, setError, setPreview, setLoading }),
    { initialProps: { city: 'Minsk' } },
  );

  rerender({ city: 'Grodno' });
  await waitFor(() => expect(setPreview).toHaveBeenCalledOnce());

  await act(async () => {
    resolveFirst({ status: 'found', location });
  });

  expect(setPreview).toHaveBeenCalledOnce();
  expect(setPreview).toHaveBeenCalledWith(expect.objectContaining({ name: 'Grodno' }));
});
