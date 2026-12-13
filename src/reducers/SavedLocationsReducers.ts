import type { SavedLocation } from '../types/types.ts';

export const SavedLocationsReducers = (
  items: SavedLocation[],
  action: { type: string; payload: SavedLocation},
) => {
  switch (action.type) {
    case 'ADD_SAVED_LOCATION':
      return [action.payload, ...items];
    case 'REMOVE_SAVED_LOCATION':
      return items.filter((item) => item.id !== action.payload.id);
    default:
      return items;
  }
};
