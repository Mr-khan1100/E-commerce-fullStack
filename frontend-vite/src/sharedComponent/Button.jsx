import React from 'react';
import './buttonStyle.css';

export default function Button({
  label,
  onClick,
  type = 'button',
  loading = false,
  disabled = false,
  variant = 'primary',
  icon = null,
  className = '',
  ...rest
}) {
  const isDisabled = disabled || loading;

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={isDisabled}
      aria-busy={loading ? 'true' : undefined}
      className={[
        'ui-btn',
        `ui-btn--${variant}`,
        isDisabled ? 'ui-btn--disabled' : '',
        className
      ].filter(Boolean).join(' ')}
      {...rest}
    >
      {loading ? (
        <span className="ui-btn__spinner" aria-hidden="true" />
      ) : (
        icon && <span className="ui-btn__icon">{icon}</span>
      )}
      <span className="ui-btn__label">{label}</span>
    </button>
  );
}
