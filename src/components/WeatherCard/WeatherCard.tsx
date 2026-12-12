import type { dataType } from '../../types/types.ts';

type Props = {
  data: dataType | null;
};
export const WeatherCard = ({ data }: Props) => {
  return (
    <div>
      {data && (
        <div>
          <p>City: {data.name}</p>
          <p>
            Temperature: {data.temperature}°{data.units === 'metric' ? 'C' : 'F'}
          </p>
          <p>Latitude: {data.latitude}</p>
          <p>Longitude: {data.longitude}</p>
        </div>
      )}
    </div>
  );
};
