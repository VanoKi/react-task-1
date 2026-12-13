import { useEffect, useReducer, useState } from 'react';
import type { SavedLocation, searchCity } from './types/types';
import { SearchBar } from './components/SearchBar';
import { findCity } from './api/geocoding.ts';
import { findWeather } from './api/weather.ts';
import { SavedLocations } from './components/SavedLocations/SavedLocations.tsx';
import { SavedLocationsReducers } from './reducers/SavedLocationsReducers.ts';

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
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<Error | null>(null);
  const [savedLocations, dispatch] = useReducer(SavedLocationsReducers, []);

  const removeCard = (data:SavedLocation) => {
    dispatch({ type: 'REMOVE_SAVED_LOCATION', payload: data });
  };

  useEffect(() => {
    if (!value) return;
    const search = value;
    let ignore = false;

    async function runSearch() {
      const location = await findCity(search.city);
      if (!location) {
        setError(new Error('City not found'));
        return;
      }
      return await findWeather({ location, units: search.units });
    }
    async function loadWeather() {
      setLoading(true);
      setError(null);
      try {
        const result = await runSearch();
        if (ignore || !result) return;
        console.log('Weather data fetched:', result);
        const newItem: SavedLocation = {
          id: crypto.randomUUID(),
          name: result.name,
          latitude: result.latitude,
          longitude: result.longitude,
          units: result.units,
          weather: {
            tempC: result.temperature,
            code: result.weather_code,
            fetchedAt: Date.now(),
          },
          status: 'success',
        };
        dispatch({ type: 'ADD_SAVED_LOCATION', payload: newItem });
      } catch (caught) {
        if (caught instanceof Error) {
          setError(caught);
        } else {
          setError(new Error('Your city does not exist'));
        }
      } finally {
        setLoading(false);
      }
    }
    loadWeather();
    return () => {
      ignore = true;
    };
  }, [value]);

  return (
    <main>
      <h1>Weather Dashboard — start here</h1>
      <p>
        Open <code>TASK.md</code> for the requirements, then work through them with your AI
        assistant as a coach (see <code>CLAUDE.md</code>). Log every decision in{' '}
        <code>CHANGELOG.md</code>.
      </p>
      <SearchBar onSearch={onSearch} />
      <div>
        {loading && <span>Loading...</span>}
        {error && <span>Error: {error.message}</span>}
      </div>
      <SavedLocations savedLocations={savedLocations} removeCard={removeCard} />
    </main>
  );
}
