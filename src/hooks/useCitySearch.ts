import { useEffect } from 'react';
import { findCity } from '../api/geocoding.ts';
import type { SavedLocation, searchCity } from '../types/types.ts';
import type { Action } from '../reducers/SavedLocationsReducers.ts';

type UseCitySearchProps = {
  value: searchCity | null;
  setError: (error: Error | null) => void;
  dispatch: (action: Action) => void;
};
export function useCitySearch({ value, setError, dispatch }: UseCitySearchProps) {
  useEffect(() => {
    if (!value) return;
    const search = value;
    let ignore = false;

    async function runSearch() {
      const location = await findCity(search.city);
      if (ignore) return;
      if (!location) {
        setError(new Error('City not found'));
        return;
      }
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
      dispatch({ type: 'ADD_SAVED_LOCATION', payload: response });
    }

    runSearch();

    return () => {
      ignore = true;
    };
  }, [value, setError, dispatch]);
}
