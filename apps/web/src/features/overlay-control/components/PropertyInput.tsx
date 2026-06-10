import { useEffect, useState } from 'react';
import { Input } from '../../../components/ui/Input';

type PropertyInputProps = {
  label: string;
  min?: number;
  multiline?: boolean;
  onChange: (value: string) => void;
  type?: 'number' | 'text';
  value: string | number;
};

export function PropertyInput({
  label,
  min,
  multiline,
  onChange,
  type = 'text',
  value,
}: PropertyInputProps) {
  const [draftValue, setDraftValue] = useState(String(value));

  useEffect(() => {
    setDraftValue(String(value));
  }, [value]);

  function handleChange(nextValue: string) {
    setDraftValue(nextValue);

    if (type !== 'number' || nextValue.trim() !== '') {
      onChange(nextValue);
    }
  }

  function handleBlur() {
    if (type === 'number' && draftValue.trim() === '') {
      setDraftValue(String(value));
    }
  }

  if (multiline) {
    return (
      <Input
        label={label}
        multiline
        rows={4}
        value={draftValue}
        onValueChange={handleChange}
      />
    );
  }

  return (
    <Input
      label={label}
      min={min}
      type={type}
      value={draftValue}
      onBlur={handleBlur}
      onValueChange={handleChange}
    />
  );
}
