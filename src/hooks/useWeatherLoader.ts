import { useEffect } from 'react';
import type { SavedLocation } from '../types/types.ts';
import { findWeather } from '../api/weather.ts';
import type { Action } from '../reducers/SavedLocationsReducers.ts';

type UseWeatherLoaderProps = {
  savedLocations: SavedLocation[];
  dispatch: (action: Action) => void;
  preview: SavedLocation | null;
  setPreview: (location: SavedLocation | null) => void;
  setLoading: (loading: boolean) => void;
};

export function useWeatherLoader({
  savedLocations,
  dispatch,
  preview,
  setPreview,
  setLoading,
}: UseWeatherLoaderProps) {
  useEffect(() => {
    let ignore = false;

    async function loadWeather() {
      const loadingLocations = savedLocations.filter((location) => location.status === 'loading');
      if (loadingLocations.length === 0) return;

      const actions = await Promise.all(
        loadingLocations.map(async (location: SavedLocation): Promise<Action> => {
          try {
            const forecast = await findWeather({ location, units: location.units });
            return {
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
            };
          } catch {
            return {
              type: 'WEATHER_ERROR',
              payload: { id: location.id, error: 'Could not load weather' },
            };
          }
        }),
      );
      if (ignore) return;
      actions.forEach(dispatch);
    }

    loadWeather();

    return () => {
      ignore = true;
    };
  }, [savedLocations, dispatch]);

  useEffect(() => {
    if (!preview || preview.status !== 'loading') return;

    const currentPreview = preview;
    let ignore = false;

    async function loadPreviewWeather() {
      try {
        const forecast = await findWeather({
          location: currentPreview,
          units: currentPreview.units,
        });

        if (ignore) return;

        setPreview({
          ...currentPreview,
          status: 'success',
          weather: {
            tempC:
              currentPreview.units === 'metric'
                ? forecast.temperature
                : ((forecast.temperature - 32) * 5) / 9,
            code: forecast.weather_code,
            fetchedAt: Date.now(),
          },
        });
        setLoading(false);
      } catch {
        if (ignore) return;

        setPreview({
          ...currentPreview,
          status: 'error',
          error: 'Could not load weather',
        });
        setLoading(false);
      }
    }

    loadPreviewWeather();

    return () => {
      ignore = true;
    };
  }, [preview, setPreview, setLoading]);
}
