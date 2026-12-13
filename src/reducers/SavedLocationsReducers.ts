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
    default:
      return items;
  }
};

type AddAction = {
  type: 'ADD_SAVED_LOCATION';
  payload: SavedLocation;
};

type UpdateAction = {
  type: 'UPDATE_LOCATION';
  payload: UpdatePayload;
};

type RemoveAction = {
  type: 'REMOVE_SAVED_LOCATION';
  payload: SavedLocation;
};

type RefetchAction = {
  type: 'REFETCH_LOCATION';
  payload: SavedLocation;
};
type Action = AddAction | UpdateAction | RemoveAction | RefetchAction;
