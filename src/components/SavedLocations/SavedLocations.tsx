import type { SavedLocation } from '../../types/types.ts';
import { WeatherCard } from '../WeatherCard/WeatherCard.tsx';
import '../../styles/SavedLocatioins.css';
import { ErrorBoundary } from '../ErrorBoundary/ErrorBoundary.tsx';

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
    <div className={'saved-locations'}>
      {savedLocations.map((location) => (
        <ErrorBoundary key={location.id} onRetry={() => refetchCity(location)}>
          <WeatherCard
            data={location}
            removeCard={removeCard}
            refetchLocation={refetchCity}
            isPreview={false}
          />
        </ErrorBoundary>
      ))}
    </div>
  );
};
