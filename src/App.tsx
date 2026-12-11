import { useEffect, useState } from 'react';
import type {dataType, searchCity} from './types/types';
import { SearchBar } from './components/SearchBar';
import type { GeocoderResponse } from './types/types';

/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to fill in
 * the whole Weather Dashboard here — read TASK.md, plan the approach with your
 * assistant, and build it in small, understood steps. Replace this component as
 * you go, and record each decision in CHANGELOG.md.
 */

export function App() {
  console.log('App rendered at:', new Date().toLocaleTimeString());
  const onSearch = (value: searchCity) => {
    setValue(value);
  };
  const [value, setValue] = useState<searchCity | null>(null);
  console.log('value:', value);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<Error | null>(null);
  const [data, setData] = useState<dataType | null>(null);

  useEffect(() => {
    if (!value) return;
    const params = new URLSearchParams({ name: value.city });
    let ignore = false;

    async function findCity() {
      try {
        const responce = await fetch(`https://geocoding-api.open-meteo.com/v1/search?${params}`);
        const data: GeocoderResponse = await responce.json();
        if (ignore) return;
        const location = data.results[0];
        if (!location) {
          console.error('City not found');
          return;
        }
        return { latitude: location.latitude, longitude: location.longitude, name: location.name };
      } catch (e) {
        console.error('Error fetching city data:', e);
      }
    }

    async function runSearch() {
      const location = await findCity();
      if (!location) return;
      const geoparams = new URLSearchParams({
        latitude: location.latitude.toString(),
        longitude: location.longitude.toString(),
        current: 'temperature_2m',
        temperature_unit: value?.units === 'metric' ? 'celsius' : 'fahrenheit',
      });
      const findWeather = await fetch(`https://api.open-meteo.com/v1/forecast?${geoparams}`);
      if (ignore) return;
      const dataWeather = await findWeather.json();
      return {
        temperature: dataWeather.current.temperature_2m,
        units: value?.units,
        name: location.name,
        latitude: location.latitude,
        longitude: location.longitude,
      }
    }
    async function loadWeather() {
      setLoading(true)
      setError(null)
      try {
        const result = await runSearch();
        if (ignore || !result) return;
        setData(result)
      }   catch (caught) {
        if (caught instanceof Error) {
          setError(caught);
        } else {
          setError(new Error('Your city does not exist'));
        }
      } finally {
        setLoading(false)
      }
    }
    loadWeather()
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
        {data && (
          <div>
            <p>City: {data.name}</p>
            <p>Temperature: {data.temperature}°{data.units === 'metric' ? 'C' : 'F'}</p>
            <p>Latitude: {data.latitude}</p>
            <p>Longitude: {data.longitude}</p>
          </div>
        )}
      </div>
    </main>
  );
}
