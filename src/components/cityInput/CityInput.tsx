import type { FC } from 'react';

type CityInputProps = {
  value: string;
  onChange: (value: string) => void;
};

export const CityInput: FC<CityInputProps> = ({ value, onChange }: CityInputProps) => {
  return <input value={value} onChange={(event) => onChange(event.currentTarget.value)} />;
};
