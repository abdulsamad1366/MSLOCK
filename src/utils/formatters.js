/**
 * Formats a numeric value into a USD currency string.
 * @param {number} value - The numeric amount.
 * @returns {string} The formatted currency string.
 */
export const formatCurrency = (value) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(value);
};
