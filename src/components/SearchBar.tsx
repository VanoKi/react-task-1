import { useState } from 'react';
import { Switcher } from './switcher/switcher';

type SearchBarProps = {
  onSearch: () => void;
};

export type Units = 'metric' | 'imperial';

export const SearchBar = ({ onSearch }: SearchBarProps) => {
  const [units, setUnits] = useState<Units>('metric');

  console.log('SearchBar rendered at:', new Date().toLocaleTimeString());

  const handleUnitsChange = (e: boolean) => {
    if (e) {
      setUnits('metric');
    } else {
      setUnits('imperial');
    }
  };

  return (
    <form>
      <input type="text" />
      <Switcher unitsChange={handleUnitsChange} label={units} checked={units === 'metric'} />
      <button onClick={onSearch}>Search</button>
    </form>
  );
};
