import type { GeocoderResponse } from '../types/types.ts';
import type { FindCityResult } from '../types/types.ts';

export async function findCity(city: string): Promise<FindCityResult> {
  const params = new URLSearchParams({ name: city });

  try {
    const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?${params}`);
    if (!response.ok) {
      return { status: 'error', error: new Error('Failed to fetch city data') };
    }
    const data: GeocoderResponse = await response.json();
    const location = data.results[0];
    if (!location) {
      return { status: 'not-found' };
    }
    return {
      status: 'found',
      location: {
        latitude: location.latitude,
        longitude: location.longitude,
        name: location.name,
        country: location.country,
      },
    };
  } catch {
    return { status: 'error', error: new Error('Failed to fetch city data') };
  }
}
