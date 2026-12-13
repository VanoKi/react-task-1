import type {SavedLocation} from "../../types/types.ts";
import {WeatherCard} from "../WeatherCard/WeatherCard.tsx";

type SavedLocationsProps = {
  savedLocations: SavedLocation[];
};
export const SavedLocations = ({savedLocations}: SavedLocationsProps) => {
  return (
    <div>
      {savedLocations.map((location) => (
        <WeatherCard data={location} key={location.id} />
      ))}
    </div>
  );
};