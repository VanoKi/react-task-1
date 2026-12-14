import { useState } from 'react';
import type { SavedLocation, searchCity } from './types/types';
import { SearchBar } from './components/SearchBar';
import { SavedLocations } from './components/SavedLocations/SavedLocations.tsx';
import { SavedLocationsReducers } from './reducers/SavedLocationsReducers.ts';
import { useLocalStorage } from './hooks/useLocalStorage.ts';
import { useCitySearch } from './hooks/useCitySearch.ts';
import { useWeatherLoader } from './hooks/useWeatherLoader.ts';
import './styles/App.css';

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

  useCitySearch({ value, setError, dispatch });

  useWeatherLoader({ savedLocations, dispatch });

  return (
    <main>
      <h1>Weather Dashboard</h1>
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
