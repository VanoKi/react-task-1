import { useState } from "react";
import { Switcher } from "./switcher/switcher";
import { CityInput } from "./cityInput/CityInput";

type SearchBarProps = {
  onSearch: () => void;
};

export type Units = "metric" | "imperial";

export const SearchBar = ({ onSearch }: SearchBarProps) => {
  const [units, setUnits] = useState<Units>("metric");
  const [city, setCity] = useState<string>("");

  console.log("SearchBar rendered at:", new Date().toLocaleTimeString());

  const handleUnitsChange = (e: boolean) => {
    if (e) {
      setUnits("metric");
    } else {
      setUnits("imperial");
    }
  };

  console.log(city)
  return (
    <form>
      <CityInput value={city} onChange={setCity} />
      <Switcher
        unitsChange={handleUnitsChange}
        label={units}
        checked={units === "metric"}
      />
      <button onClick={onSearch}>Search</button>
    </form>
  );
};
