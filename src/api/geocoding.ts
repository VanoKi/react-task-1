import type { GeocoderResponse } from '../types/types.ts';

export async function findCity(city: string) {
  const params = new URLSearchParams({ name: city });

  try {
    const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?${params}`);
    const data: GeocoderResponse = await response.json();
    const location = data.results[0];
    if (!location) {
      return null;
    }
    return {
      latitude: location.latitude,
      longitude: location.longitude,
      name: location.name,
      country: location.country,
    };
  } catch {
    return null;
  }
}
