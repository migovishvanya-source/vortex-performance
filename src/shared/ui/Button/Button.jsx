import './Button.css';

export const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  disabled = false,
  type = 'button',
  onClick,
  className = '',
  ...props
}) => {
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`vp-btn vp-btn--${variant} vp-btn--${size} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};