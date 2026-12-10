import type { FC } from 'react';
import './switcher.css';

type SwitcherProps = {
  unitsChange: (e: boolean) => void;
  label: string;
  checked: boolean;
};

export const Switcher: FC<SwitcherProps> = ({ unitsChange, label, checked }: SwitcherProps) => {
  return (
    <label className="switch-wrapper">
      {label && <span className="switch-label">{label}</span>}
      <div className="switch">
        <input
          type="checkbox"
          checked={checked}
          onChange={(event) => {
            unitsChange(event.currentTarget.checked);
          }}
        />
        <span className="slider" />
      </div>
    </label>
  );
};
