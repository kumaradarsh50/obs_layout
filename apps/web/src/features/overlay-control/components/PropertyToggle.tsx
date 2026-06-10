import { Toggle } from '../../../components/ui/Toggle';

type PropertyToggleProps = {
  checked: boolean;
  label: string;
  onChange: (checked: boolean) => void;
};

export function PropertyToggle({
  checked,
  label,
  onChange,
}: PropertyToggleProps) {
  return (
    <Toggle
      checked={checked}
      label={label}
      onChange={(event) => onChange(event.currentTarget.checked)}
    />
  );
}
