import type { SavedLocation } from '../../types/types.ts';
import { weatherCode } from '../../api/weatherCode.ts';
import '../../styles/WeatherCard.css';
import {useState} from "react";

type Props = {
  data: SavedLocation | null;
  removeCard: (data: SavedLocation) => void;
  refetchLocation: (data: SavedLocation) => void;
};
export const WeatherCard = ({ data, removeCard, refetchLocation }: Props) => {
  const [testError, setTestError] = useState(false);

  if (testError) {
    throw new Error('Test error in WeatherCard');
  }
  return (
    <div className={'weather-card'}>
      {data && (
        <div>
          {data.status === 'loading' && <span>Loading...</span>}
          {data.status === 'error' && <span>Error: {data.error}</span>}
          {/*<p>Latitude: {data.latitude}</p>*/}
          {/*<p>Longitude: {data.longitude}</p>*/}
          <p>
            City: <span className={'weather-card__text'}>{data.name}</span>
          </p>
          <p>
            Country: <span className={'weather-card__text'}>{data.country}</span>
          </p>
          <p>
            {data.weather && (
              <span>
                Temperature:{' '}
                <span className={'weather-card__text'}>
                  {data.units === 'metric' ? data.weather.tempC : (data.weather.tempC * 9) / 5 + 32}
                </span>
                {data.units === 'metric' ? '°C' : '°F'}
              </span>
            )}
          </p>
          <p>
            Weather:{' '}
            <span className={'weather-card__text'}>
              {data.weather ? weatherCode(data.weather.code) : ''}
            </span>
          </p>
          <button onClick={() => removeCard(data)}>X</button>
          <button onClick={() => refetchLocation(data)}>O</button>
          <button onClick={() => setTestError(true)}>
            Test Error
          </button>
        </div>
      )}
    </div>
  );
};
