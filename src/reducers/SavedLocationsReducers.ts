import type { SavedLocation, UpdatePayload } from '../types/types.ts';

export const SavedLocationsReducers = (items: SavedLocation[], action: Action) => {
  switch (action.type) {
    case 'ADD_SAVED_LOCATION':
      return [action.payload, ...items];
    case 'REMOVE_SAVED_LOCATION':
      return items.filter((item) => item.id !== action.payload.id);
    case 'REFETCH_LOCATION':
      return items.map((item) =>
        item.id === action.payload.id ? { ...item, status: 'loading' as const } : item,
      );
    case 'UPDATE_LOCATION':
      return items.map((item) =>
        item.id === action.payload.id
          ? {
              ...item,
              status: 'success' as const,
              weather: action.payload.weather,
            }
          : item,
      );
    case 'WEATHER_ERROR':
      return items.map((item) =>
        item.id === action.payload.id
          ? {
              ...item,
              status: 'error' as const,
              error: action.payload.error,
            }
          : item,
      );
    default:
      return items;
  }
};

export type AddAction = {
  type: 'ADD_SAVED_LOCATION';
  payload: SavedLocation;
};

export type UpdateAction = {
  type: 'UPDATE_LOCATION';
  payload: UpdatePayload;
};

export type RemoveAction = {
  type: 'REMOVE_SAVED_LOCATION';
  payload: SavedLocation;
};

export type RefetchAction = {
  type: 'REFETCH_LOCATION';
  payload: SavedLocation;
};
export type WeatherErrorAction = {
  type: 'WEATHER_ERROR';
  payload: {
    id: string;
    error: string;
  };
};
export type Action = AddAction | UpdateAction | RemoveAction | RefetchAction | WeatherErrorAction;
