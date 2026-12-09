import { useState } from 'react';

type SearchBarProps = {
  onSearch: () => void;
};

type Units = 'metric' | 'imperial';

export const SearchBar = ({ onSearch }: SearchBarProps) => {
  const [units, setUnits] = useState<Units>('metric');
  const handleUnitsChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.currentTarget.checked) {
      setUnits('metric');
    } else {
      setUnits('imperial');
    }
  };
  return (
    <form>
      <input type="text" />
      <input type="checkbox" checked={units === 'metric'} onChange={handleUnitsChange} />
      <button onClick={onSearch}>Search</button>
    </form>
  );
};
