import type { SavedLocation } from '../../types/types.ts';
import { WeatherCard } from '../WeatherCard/WeatherCard.tsx';

type SavedLocationsProps = {
  savedLocations: SavedLocation[];
  removeCard: (data: SavedLocation) => void;
  refetchCity: (data: SavedLocation) => void;
};
export const SavedLocations = ({
  savedLocations,
  removeCard,
  refetchCity,
}: SavedLocationsProps) => {
  return (
    <div>
      {savedLocations.map((location) => (
        <WeatherCard
          data={location}
          key={location.id}
          removeCard={removeCard}
          refetchLocation={refetchCity}
        />
      ))}
    </div>
  );
};
