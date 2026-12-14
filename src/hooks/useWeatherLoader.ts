import { useEffect } from 'react';
import type { SavedLocation } from '../types/types.ts';
import { findWeather } from '../api/weather.ts';
import type { Action } from '../reducers/SavedLocationsReducers.ts';

type UseWeatherLoaderProps = {
  savedLocations: SavedLocation[];
  dispatch: (action: Action) => void;
};

export function useWeatherLoader({ savedLocations, dispatch }: UseWeatherLoaderProps) {
  useEffect(() => {
    let ignore = false;

    async function loadWeather() {
      const loadingLocations = savedLocations.filter((location) => location.status === 'loading');
      if (loadingLocations.length === 0) return;

      await Promise.all(
        loadingLocations.map(async (location: SavedLocation) => {
          try {
            const forecast = await findWeather({ location, units: location.units });
            if (ignore) return;
            dispatch({
              type: 'UPDATE_LOCATION',
              payload: {
                id: location.id,
                weather: {
                  tempC:
                    location.units === 'metric'
                      ? forecast.temperature
                      : ((forecast.temperature - 32) * 5) / 9,
                  code: forecast.weather_code,
                  fetchedAt: Date.now(),
                },
              },
            });
          } catch {
            if (ignore) return;
            dispatch({
              type: 'WEATHER_ERROR',
              payload: { id: location.id, error: 'Could not load weather' },
            });
          }
        }),
      );
    }

    loadWeather();

    return () => {
      ignore = true;
    };
  }, [savedLocations, dispatch]);
}
