import { useState } from 'react';

type Props = {
  initialValue?: string;
  onSearch: (query: string) => void;
};
export const SearchBar = ({ initialValue, onSearch }: Props) => {
  const [value, setValue] = useState(initialValue || '');

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSearch(value.trim());
      }}
    >
      <input
        type="text"
        placeholder="Search products..."
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <button type="submit">Search</button>
    </form>
  );
};
