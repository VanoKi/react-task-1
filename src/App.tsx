import {useEffect, useState} from 'react';
import type {searchCity} from './types/types';
import {SearchBar} from './components/SearchBar';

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

  useEffect(() => {
    if (!value) return;
    const params = new URLSearchParams({name: value.city})
    let ignore = false

    async function findCity() {
      try {
        const responce = await fetch(
          `https://geocoding-api.open-meteo.com/v1/search?${params}`
        )
        const data = await responce.json()
        if (!ignore) console.log(data)

      } catch (e) {
        console.error('Error fetching city data:', e)
      }
    }

    void findCity()
    return () => {
      ignore = true
    }
  }, [value])

  return (
    <main>
      <h1>Weather Dashboard — start here</h1>
      <p>
        Open <code>TASK.md</code> for the requirements, then work through them with your AI
        assistant as a coach (see <code>CLAUDE.md</code>). Log every decision in{' '}
        <code>CHANGELOG.md</code>.
      </p>
      <SearchBar onSearch={onSearch}/>
      <p>
        {value?.city} {value?.units}
      </p>
    </main>
  );
}
