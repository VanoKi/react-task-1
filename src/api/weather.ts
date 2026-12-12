import type { GeocoderResult, Units } from '../types/types.ts';

export async function findWeather({ location, units }: { location: GeocoderResult; units: Units }) {
  const geoparams = new URLSearchParams({
    latitude: location.latitude.toString(),
    longitude: location.longitude.toString(),
    current: 'temperature_2m',
    temperature_unit: units === 'metric' ? 'celsius' : 'fahrenheit',
  });
  const response = await fetch(`https://api.open-meteo.com/v1/forecast?${geoparams}`);
  const dataWeather = await response.json();
  return {
    temperature: dataWeather.current.temperature_2m,
    units: units,
    name: location.name,
    latitude: location.latitude,
    longitude: location.longitude,
  };
}
