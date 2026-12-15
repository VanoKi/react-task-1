import { useEffect } from 'react';
import { findCity } from '../api/geocoding.ts';
import type { SavedLocation, searchCity } from '../types/types.ts';

type UseCitySearchProps = {
  value: searchCity | null;
  setError: (error: Error | null) => void;
  setPreview: (location: SavedLocation | null) => void;
  setLoading: (loading: boolean) => void;
};
export function useCitySearch({ value, setError, setPreview, setLoading }: UseCitySearchProps) {
  useEffect(() => {
    if (!value) return;
    const search = value;
    let ignore = false;

    async function runSearch() {
      const result = await findCity(search.city);
      if (ignore) return;

      if (result.status === 'error') {
        setError(result.error);
        setLoading(false);
        return;
      }

      if (result.status !== 'found' || !result.location) {
        setError(new Error('City not found'));
        setLoading(false);
        return;
      }

      const location = result.location;
      setError(null);

      const response: SavedLocation = {
        id: crypto.randomUUID(),
        name: location.name,
        latitude: location.latitude,
        longitude: location.longitude,
        units: search.units,
        status: 'loading',
        country: location.country,
      };
      setPreview(response);
    }

    runSearch();

    return () => {
      ignore = true;
    };
  }, [value, setError, setPreview, setLoading]);
}
