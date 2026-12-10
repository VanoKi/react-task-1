import { useState } from "react";
import { Switcher } from "./switcher/switcher";
import { CityInput } from "./cityInput/CityInput";
import type { searchCity, Units } from "../types/types";

export type SearchBarProps = {
  onSearch: (value: searchCity) => void;
};

export const SearchBar = ({ onSearch }: SearchBarProps) => {
  const [units, setUnits] = useState<Units>("metric");
  const [city, setCity] = useState<string>("");
  const trimCity = city.trim();

  console.log("SearchBar rendered at:", new Date().toLocaleTimeString());

  const handleUnitsChange = (e: boolean) => {
    if (e) {
      setUnits("metric");
    } else {
      setUnits("imperial");
    }
  };

  const handleOnSearch = () => {
    if (trimCity) {
      onSearch({ city: trimCity, units });
      setCity("");
    }
  };

  console.log(city);
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        handleOnSearch();
      }}
    >
      <CityInput value={city} onChange={setCity} />
      <Switcher
        unitsChange={handleUnitsChange}
        label={units}
        checked={units === "metric"}
      />
      <button type="submit" disabled={!trimCity}>
        Search
      </button>
    </form>
  );
};
