import { useEffect, useState } from 'react';
import type { SavedLocation, searchCity } from './types/types';
import { SearchBar } from './components/SearchBar';
import { findCity } from './api/geocoding.ts';
import { findWeather } from './api/weather.ts';
import { SavedLocations } from './components/SavedLocations/SavedLocations.tsx';
import { SavedLocationsReducers } from './reducers/SavedLocationsReducers.ts';
import { useLocalStorage } from './hooks/useLocalStorage.ts';

/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to fill in
 * the whole Weather Dashboard here — read TASK.md, plan the approach with your
 * assistant, and build it in small, understood steps. Replace this component as
 * you go, and record each decision in CHANGELOG.md.
 */

export function App() {
  const onSearch = (value: searchCity) => {
    setValue(value);
  };
  const [value, setValue] = useState<searchCity | null>(null);
  const [loading] = useState<boolean>(false);
  const [error, setError] = useState<Error | null>(null);
  const [savedLocations, dispatch] = useLocalStorage('savedLocations', SavedLocationsReducers, []);

  const removeCard = (data: SavedLocation) => {
    dispatch({ type: 'REMOVE_SAVED_LOCATION', payload: data });
  };

  const refetchCity = (data: SavedLocation) => {
    dispatch({ type: 'REFETCH_LOCATION', payload: data });
  };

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
      };
      dispatch({ type: 'ADD_SAVED_LOCATION', payload: response });
    }

    runSearch();

    return () => {
      ignore = true;
    };
  }, [value]);

  useEffect(() => {
    async function loadWeather() {
      const loadingLocations = savedLocations.filter((location) => location.status === 'loading');

      const results = await Promise.all(
        loadingLocations.map(async (location: SavedLocation) => {
          const forecast = await findWeather({ location, units: location.units });
          return {
            id: location.id,
            weather: {
              tempC: forecast.temperature,
              code: forecast.weather_code,
              fetchedAt: Date.now(),
            },
          };
        }),
      );

      results.forEach((result) => {
        dispatch({ type: 'UPDATE_LOCATION', payload: result });
      });
    }

    loadWeather();
  }, [savedLocations]);

  return (
    <main>
      <h1>Weather Dashboard — start here</h1>
      <SearchBar onSearch={onSearch} />
      <div>
        {loading && <span>Loading...</span>}
        {error && <span>Error: {error.message}</span>}
      </div>
      <SavedLocations
        savedLocations={savedLocations}
        removeCard={removeCard}
        refetchCity={refetchCity}
      />
    </main>
  );
}
