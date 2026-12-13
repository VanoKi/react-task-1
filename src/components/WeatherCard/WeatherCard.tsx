import type { SavedLocation } from '../../types/types.ts';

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
          <p>City: {data.name}</p>
          <p>
            {data.weather && (
              <span>
                Temperature: {data.weather.tempC}°{data.units === 'metric' ? 'C' : 'F'}
              </span>
            )}
          </p>
          <p>Latitude: {data.latitude}</p>
          <p>Longitude: {data.longitude}</p>
          <button onClick={() => removeCard(data)}>X</button>
          <button onClick={() => refetchLocation(data)}>O</button>
        </div>
      )}
    </div>
  );
};
