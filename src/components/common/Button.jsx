import React from 'react';

/**
 * Reusable premium button component.
 * @param {Object} props
 * @param {React.ReactNode} props.children - Button label or contents.
 * @param {'primary'|'accent'|'outline'|'secondary'} [props.variant='primary'] - Design style.
 * @param {'sm'|'md'|'lg'} [props.size='md'] - Sizing.
 * @param {boolean} [props.fullWidth=false] - Width setting.
 * @param {React.ButtonHTMLAttributes<HTMLButtonElement>} [props.rest] - Extra button parameters.
 */
export const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
  disabled = false,
  ...rest
}) => {
  const baseStyle = "inline-flex items-center justify-center font-heading font-semibold uppercase tracking-wider rounded-none transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-[1.02] active:scale-[0.98]";
  
  const variants = {
    primary: "bg-brand-red text-white hover:bg-brand-red-dark focus:ring-brand-red",
    accent: "bg-brand-gold text-brand-black hover:bg-brand-gold-light focus:ring-brand-gold",
    outline: "bg-transparent text-brand-black border-2 border-brand-black hover:bg-brand-black hover:text-white focus:ring-brand-black",
    secondary: "bg-brand-black text-white hover:bg-zinc-800 focus:ring-brand-black",
  };

  const sizes = {
    sm: "px-3 py-1.5 text-xs",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base",
  };

  const widthStyle = fullWidth ? "w-full" : "";

  return (
    <button
      className={`${baseStyle} ${variants[variant]} ${sizes[size]} ${widthStyle} ${className}`}
      disabled={disabled}
      {...rest}
    >
      {children}
    </button>
  );
};
