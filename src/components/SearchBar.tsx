import { useState } from 'react';
import { Switcher } from './switcher/switcher';

type SearchBarProps = {
  onSearch: () => void;
};

export type Units = 'metric' | 'imperial';

export const SearchBar = ({ onSearch }: SearchBarProps) => {
  const [units, setUnits] = useState<Units>('metric');
  const handleUnitsChange = (e: boolean) => {
    if (e) {
      setUnits('metric');
    } else {
      setUnits('imperial');
    }
  };

  console.log(units);
  return (
    <form>
      <input type="text" />
      <Switcher unitsChange={handleUnitsChange} label={units} />
      <button onClick={onSearch}>Search</button>
    </form>
  );
};
