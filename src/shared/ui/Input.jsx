import { useId } from 'react';
import './Input.css';

export function Input({ label, error, id, className = '', ...props }) {
  const generatedId = useId();
  const inputId = id || generatedId;
  const errorId = `${inputId}-error`;

  return (
    <div className={['input', error ? 'input--error' : '', className].filter(Boolean).join(' ')}>
      {label && (
        <label className="input__label" htmlFor={inputId}>
          {label}
        </label>
      )}
      <input
        id={inputId}
        className="input__field"
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        {...props}
      />
      {error && (
        <span className="input__error" id={errorId}>
          {error}
        </span>
      )}
    </div>
  );
}
