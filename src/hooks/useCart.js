import { useContext } from 'react';
import { CartContext } from '../context/CartContext';

/**
 * Custom hook to consume the Cart Context.
 * @returns {import('../context/CartContext').CartContextType} The cart context state and operations.
 * @throws {Error} If used outside of a CartProvider.
 */
export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
