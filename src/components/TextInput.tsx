import { useId, type InputHTMLAttributes } from 'react';

export interface TextInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'id'> {
  label: string;
  error?: string;
  id?: string;
}

/** Reusable Text Input component from the design system. */
export function TextInput({ label, error, id, type = 'text', ...rest }: TextInputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const errorId = `${inputId}-error`;

  return (
    <div className="text-input">
      <label htmlFor={inputId}>{label}</label>
      <input
        id={inputId}
        type={type}
        className="text-input__control"
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        {...rest}
      />
      {error && (
        <span id={errorId} className="text-input__error" role="alert">
          {error}
        </span>
      )}
    </div>
  );
}
