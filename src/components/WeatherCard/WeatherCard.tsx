import type {SavedLocation} from '../../types/types.ts';

type Props = {
  data: SavedLocation | null;
};
export const WeatherCard = ({data}: Props) => {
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
        </div>
      )}
    </div>
  );
};
