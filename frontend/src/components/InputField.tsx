import { useId, type InputHTMLAttributes } from 'react';

/** Reusable UI component: Input Field (approved design system component). */
export interface InputFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export function InputField({ label, error, id, className, ...rest }: InputFieldProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const errorId = `${inputId}-error`;
  const classes = ['input-field', error ? 'input-field--error' : '', className]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes}>
      <label htmlFor={inputId}>{label}</label>
      <input
        id={inputId}
        className="input-field__input"
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        {...rest}
      />
      {error && (
        <span id={errorId} role="alert" className="input-field__error">
          {error}
        </span>
      )}
    </div>
  );
}
