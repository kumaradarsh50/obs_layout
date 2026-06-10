import type { InputHTMLAttributes } from 'react';

type ToggleProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & {
  checked: boolean;
  label: string;
};

export function Toggle({ checked, label, ...props }: ToggleProps) {
  return (
    <label className="ui-toggle">
      <span>{label}</span>
      <input checked={checked} type="checkbox" {...props} />
      <i aria-hidden="true" />
    </label>
  );
}
