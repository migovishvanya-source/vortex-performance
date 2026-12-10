import './Input.css';

export const Input = ({
  label,
  error,
  disabled = false,
  id,
  className = '',
  ...props
}) => {
  return (
    <div className={`vp-input-group ${className}`}>
      {label && (
        <label htmlFor={id} className="vp-input-label">
          {label}
        </label>
      )}
      <input
        id={id}
        disabled={disabled}
        className={`vp-input ${error ? 'vp-input--error' : ''}`}
        {...props}
      />
      {error && <span className="vp-input-error">{error}</span>}
    </div>
  );
};