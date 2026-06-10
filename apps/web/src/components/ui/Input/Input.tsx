import type {
  ChangeEvent,
  InputHTMLAttributes,
  TextareaHTMLAttributes,
} from 'react';
import { cn } from '../../../utils/cn';

type SharedProps = {
  label: string;
  value: string | number;
  onValueChange: (value: string) => void;
};

type InputProps = SharedProps &
  Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'value'>;

type TextareaProps = SharedProps &
  Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'onChange' | 'value'> & {
    multiline: true;
  };

export function Input(props: InputProps | TextareaProps) {
  const { className, label, onValueChange, value, ...fieldProps } = props;

  function handleChange(
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    onValueChange(event.currentTarget.value);
  }

  return (
    <label className={cn('ui-field', className)}>
      <span>{label}</span>
      {'multiline' in props ? (
        <textarea
          {...(fieldProps as TextareaHTMLAttributes<HTMLTextAreaElement>)}
          value={value}
          onChange={handleChange}
        />
      ) : (
        <input
          {...(fieldProps as InputHTMLAttributes<HTMLInputElement>)}
          value={value}
          onChange={handleChange}
        />
      )}
    </label>
  );
}
