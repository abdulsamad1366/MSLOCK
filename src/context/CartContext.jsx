import React, { createContext, useState, useEffect } from 'react';

/**
 * @typedef {Object} Product
 * @property {string} id - Unique identifier.
 * @property {string} name - Product name.
 * @property {number} price - Unit price.
 * @property {string} category - Category slug.
 * @property {string} finish - Product finish style (e.g. Gold/Brass).
 * @property {number} stock - Number of units in stock.
 * @property {number} rating - Average customer review.
 * @property {string} image - Image URL or SVG data.
 */

/**
 * @typedef {Object} CartItem
 * @property {string} id - Product ID.
 * @property {string} name - Product name.
 * @property {number} price - Unit price.
 * @property {string} finish - Product finish.
 * @property {number} stock - Available stock level.
 * @property {string} image - Product image URI.
 * @property {number} quantity - Quantity in cart.
 */

/**
 * @typedef {Object} CartContextType
 * @property {CartItem[]} cartItems - Array of active items in the cart.
 * @property {function(Product, number=): void} addToCart - Add item or increment quantity.
 * @property {function(string): void} removeFromCart - Remove item from the cart.
 * @property {function(string, number): void} updateQuantity - Change the quantity of a specific item.
 * @property {function(): void} clearCart - Reset cart to empty.
 * @property {number} cartCount - Total items count (quantity sum).
 * @property {number} cartTotal - Total cost of all items.
 */

/**
 * React Context for cart operations.
 * @type {React.Context<CartContextType | null>}
 */
export const CartContext = createContext(null);

const CART_STORAGE_KEY = 'malik_hardware_cart';

/**
 * Provider component for Cart Context.
 * @param {Object} props
 * @param {React.ReactNode} props.children
 */
export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      console.error("Failed to parse cart items from localStorage", e);
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);

  // Sync to local storage whenever cartItems change
  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
  }, [cartItems]);

  /**
   * Adds a product to the cart or increments its quantity.
   * Checks stock level to prevent over-adding.
   * @param {Product} product - The product details to add.
   * @param {number} [quantity=1] - Quantity to add.
   */
  const addToCart = (product, quantity = 1) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === product.id);
      if (existingItem) {
        const newQty = existingItem.quantity + quantity;
        const boundedQty = Math.min(newQty, product.stock);
        return prevItems.map((item) =>
          item.id === product.id ? { ...item, quantity: boundedQty } : item
        );
      } else {
        const boundedQty = Math.min(quantity, product.stock);
        return [
          ...prevItems,
          {
            id: product.id,
            name: product.name,
            price: product.price,
            finish: product.finish,
            stock: product.stock,
            image: product.image,
            quantity: boundedQty,
          },
        ];
      }
    });
    // Premium feature: automatically open the cart drawer when item is added
    setIsCartOpen(true);
  };

  /**
   * Removes an item completely from the cart.
   * @param {string} productId - ID of the product to remove.
   */
  const removeFromCart = (productId) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== productId));
  };

  /**
   * Updates the exact quantity of a product in the cart.
   * Bounds quantity between 1 and product's maximum available stock.
   * @param {string} productId - Product ID.
   * @param {number} quantity - Target quantity.
   */
  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCartItems((prevItems) =>
      prevItems.map((item) => {
        if (item.id === productId) {
          const boundedQty = Math.min(quantity, item.stock);
          return { ...item, quantity: boundedQty };
        }
        return item;
      })
    );
  };

  /**
   * Clears all items from the cart.
   */
  const clearCart = () => {
    setCartItems([]);
  };

  // Derived properties
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
        cartTotal,
        isCartOpen,
        setIsCartOpen,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
