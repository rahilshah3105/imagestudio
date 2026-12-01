import * as React from 'react';
import { MintSelect } from '../mint-ui';

interface Option {
  value: string;
  label: string;
}

interface CustomDropdownProps {
  options: Option[];
  value: string;
  onChange: (value: string) => void;
}

type MintSelectProps = {
  options: Option[];
  value: string;
  onChange: (value: string) => void;
  eventStyle?: boolean;
  fullWidth?: boolean;
  compact?: boolean;
  placeholder?: string;
};

// The shared control is plain JS; give it an explicit local prop contract.
const MintSelectControl = MintSelect as unknown as React.ComponentType<MintSelectProps>;

/** Thin compatibility wrapper around the shared Mint select control. */
export const CustomDropdown: React.FC<CustomDropdownProps> = ({ options, value, onChange }) => (
  <MintSelectControl
    fullWidth
    compact
    options={options}
    value={value}
    onChange={(next: string) => onChange(next)}
    eventStyle={false}
    placeholder="Select Option"
  />
);
