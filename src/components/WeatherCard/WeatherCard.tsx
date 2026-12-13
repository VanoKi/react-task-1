import type { SavedLocation } from '../../types/types.ts';

type Props = {
  data: SavedLocation | null;
  removeCard: (data: SavedLocation) => void
};
export const WeatherCard = ({ data, removeCard }: Props) => {
  return (
    <div>
      {data && (
        <div>
          <p>City: {data.name}</p>
          <p>
            Temperature: {data.weather.tempC}°{data.units === 'metric' ? 'C' : 'F'}
          </p>
          <p>Latitude: {data.latitude}</p>
          <p>Longitude: {data.longitude}</p>
          <button onClick={() => removeCard(data)}>
            X
          </button>
        </div>
      )}
    </div>
  );
};
