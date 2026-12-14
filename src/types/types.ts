export type searchCity = {
  city: string;
  units: Units;
};

export type Units = 'metric' | 'imperial';

export type GeocoderResponse = {
  results: GeocoderResult[];
};

export type GeocoderResult = {
  name: string;
  latitude: number;
  longitude: number;
  country?: string;
};

export type WeatherResponse = {
  current: {
    temperature_2m: number;
    weather_code: number;
  };
};

export type dataType = {
  temperature: number;
  weather_code: number;
  units: Units;
  name: string;
  latitude: number;
  longitude: number;
};

export interface SavedLocation {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  units: Units;
  weather?: weather;
  status: Status;
  error?: string;
  country?: string;
}

export type weather = {
  tempC: number;
  code: number;
  fetchedAt: number;
};

export type Status = 'idle' | 'loading' | 'success' | 'error';

export type UpdatePayload = {
  id: string;
  weather: weather;
};

export type FindCityResult =
  | { status: 'found'; location: GeocoderResult }
  | { status: 'not-found' }
  | { status: 'error'; error: Error };
