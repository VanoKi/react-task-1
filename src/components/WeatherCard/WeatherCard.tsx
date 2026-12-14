import type { SavedLocation } from '../../types/types.ts';
import { weatherCode } from '../../api/weatherCode.ts';

type Props = {
  data: SavedLocation | null;
  removeCard: (data: SavedLocation) => void;
  refetchLocation: (data: SavedLocation) => void;
};
export const WeatherCard = ({ data, removeCard, refetchLocation }: Props) => {
  return (
    <div>
      {data && (
        <div>
          {data.status === 'loading' && <span>Loading...</span>}
          {data.status === 'error' && <span>Error: {data.error}</span>}
          <p>Latitude: {data.latitude}</p>
          <p>Longitude: {data.longitude}</p>
          <p>City: {data.name}</p>
          <p>
            {data.weather && (
              <span>
                Temperature:{' '}
                {data.units === 'metric' ? data.weather.tempC : (data.weather.tempC * 9) / 5 + 32}
                {data.units === 'metric' ? '°C' : '°F'}
              </span>
            )}
          </p>
          <p>Weather: {data.weather ? weatherCode(data.weather.code) : ''}</p>
          <button onClick={() => removeCard(data)}>X</button>
          <button onClick={() => refetchLocation(data)}>O</button>
        </div>
      )}
    </div>
  );
};
