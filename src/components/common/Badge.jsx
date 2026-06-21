import React from 'react';

/**
 * Reusable Badge component for visual categorization.
 * @param {Object} props
 * @param {string} props.text - Badge content.
 * @param {'red'|'gold'|'black'|'gray'} [props.variant='gray'] - Styling variant.
 */
export const Badge = ({ text, variant = 'gray', className = '' }) => {
  const baseStyle = "inline-flex items-center px-2 py-0.5 text-2xs font-heading font-semibold uppercase tracking-wider";
  
  const variants = {
    red: "bg-brand-red text-white",
    gold: "bg-brand-gold text-brand-black",
    black: "bg-brand-black text-white",
    gray: "bg-gray-200 text-gray-700",
  };

  return (
    <span className={`${baseStyle} ${variants[variant]} ${className}`}>
      {text}
    </span>
  );
};
