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
};

export type WeatherResponse = {
  current: {
    temperature_2m: number;
  };
};

export type dataType = {
  temperature: number;
  units: Units;
  name: string;
  latitude: number;
  longitude: number;
};
