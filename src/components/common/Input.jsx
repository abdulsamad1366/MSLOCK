import React from 'react';

/**
 * Reusable input field component.
 * @param {Object} props
 * @param {string} props.label - Display label for input.
 * @param {string} [props.error] - Error message display.
 * @param {string} [props.type='text'] - Input type.
 * @param {React.InputHTMLAttributes<HTMLInputElement>} [props.rest] - Extra input parameters.
 */
export const Input = ({
  label,
  error,
  type = 'text',
  id,
  className = '',
  ...rest
}) => {
  return (
    <div className="w-full mb-4">
      {label && (
        <label 
          htmlFor={id} 
          className="block text-xs font-heading font-semibold text-brand-black uppercase tracking-wider mb-1.5"
        >
          {label}
        </label>
      )}
      <input
        type={type}
        id={id}
        className={`w-full px-4 py-3 bg-surface-white border border-gray-300 font-body text-brand-black text-sm rounded-none focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold transition-colors ${
          error ? 'border-brand-red focus:border-brand-red focus:ring-brand-red' : ''
        } ${className}`}
        {...rest}
      />
      {error && (
        <p className="mt-1 text-xs font-body text-brand-red font-medium">
          {error}
        </p>
      )}
    </div>
  );
};
