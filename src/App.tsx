import { useState } from 'react';
import type { SavedLocation, searchCity } from './types/types';
import { SearchBar } from './components/SearchBar';
import { SavedLocations } from './components/SavedLocations/SavedLocations.tsx';
import { SavedLocationsReducers } from './reducers/SavedLocationsReducers.ts';
import { useLocalStorage } from './hooks/useLocalStorage.ts';
import { useCitySearch } from './hooks/useCitySearch.ts';
import { useWeatherLoader } from './hooks/useWeatherLoader.ts';
import './styles/App.css';
import { WeatherCard } from './components/WeatherCard/WeatherCard.tsx';
import { ErrorBoundary } from './components/ErrorBoundary/ErrorBoundary.tsx';

export function App() {
  const [value, setValue] = useState<searchCity | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const [savedLocations, dispatch] = useLocalStorage('savedLocations', SavedLocationsReducers, []);
  const [preview, setPreview] = useState<SavedLocation | null>(null);

  const onSearch = (value: searchCity) => {
    setValue(value);
    setLoading(true);
  };

  const removeCard = (data: SavedLocation) => {
    dispatch({ type: 'REMOVE_SAVED_LOCATION', payload: data });
  };

  const refetchCity = (data: SavedLocation) => {
    dispatch({ type: 'REFETCH_LOCATION', payload: data });
  };

  const AddPreview = (data: SavedLocation) => {
    dispatch({ type: 'ADD_SAVED_LOCATION', payload: data });
    setPreview(null);
  };

  const onRetry = () => {
    if (!preview) return;
    setPreview({ ...preview, status: 'loading', error: undefined });
  };

  useCitySearch({ value, setError, setPreview, setLoading });

  useWeatherLoader({ savedLocations, dispatch, preview, setPreview, setLoading });

  return (
    <main>
      <h1>Weather Dashboard</h1>
      <SearchBar onSearch={onSearch} />
      <div>
        {loading && preview?.status !== 'loading' && <span>Loading...</span>}
        {error && <span>Error: {error.message}</span>}
        <ErrorBoundary onRetry={onRetry} key={preview?.id}>
          <WeatherCard
            data={preview}
            isPreview={true}
            onAdd={AddPreview}
            removeCard={() => {}}
            refetchLocation={() => {}}
          />
        </ErrorBoundary>
      </div>
      <SavedLocations
        savedLocations={savedLocations}
        removeCard={removeCard}
        refetchCity={refetchCity}
      />
    </main>
  );
}
