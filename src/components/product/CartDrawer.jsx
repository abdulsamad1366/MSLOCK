import React, { useEffect, useRef } from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';
import { useCart } from '../../hooks/useCart';
import { formatCurrency } from '../../utils/formatters';
import { Button } from '../common/Button';

export const CartDrawer = () => {
  const {
    cartItems,
    cartTotal,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    clearCart
  } = useCart();

  const drawerRef = useRef(null);

  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsCartOpen(false);
      }
    };
    if (isCartOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isCartOpen, setIsCartOpen]);

  if (!isCartOpen) return null;

  const handleCheckout = () => {
    alert("Scaffolding Checkout: Proceeding to process payments for mock items.");
    clearCart();
    setIsCartOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden" role="dialog" aria-modal="true">
      {/* Backdrop overlay */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-xs transition-opacity duration-300"
        onClick={() => setIsCartOpen(false)}
      />

      <div className="absolute inset-y-0 right-0 max-w-full flex">
        {/* Drawer Panel */}
        <div
          ref={drawerRef}
          className="w-screen max-w-md bg-surface-white flex flex-col shadow-2xl border-l border-zinc-200"
        >
          {/* Drawer Header */}
          <div className="p-6 border-b border-gray-200 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <ShoppingBag className="h-5 w-5 text-brand-red" />
              <h2 className="font-heading font-bold text-base uppercase text-brand-black tracking-wider">
                Shopping Cart
              </h2>
            </div>
            <button
              onClick={() => setIsCartOpen(false)}
              className="p-1.5 hover:bg-gray-100 text-brand-black transition-colors rounded-none"
              aria-label="Close Cart"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Drawer Items Container */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {cartItems.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                <ShoppingBag className="h-16 w-16 text-zinc-300 stroke-[1.5]" />
                <div>
                  <h3 className="font-heading font-bold text-sm text-brand-black uppercase tracking-wider">
                    Your Cart is Empty
                  </h3>
                  <p className="text-xs text-gray-500 font-body mt-1">
                    Quality security and handles are just a few clicks away.
                  </p>
                </div>
                <Button variant="outline" size="sm" onClick={() => setIsCartOpen(false)}>
                  Continue Shopping
                </Button>
              </div>
            ) : (
              cartItems.map((item) => (
                <div key={item.id} className="flex space-x-4 border-b border-gray-100 pb-5 last:border-b-0 last:pb-0">
                  {/* Item Image with White Background */}
                  <div className="w-20 h-20 bg-white border border-gray-200 shrink-0 p-2 flex items-center justify-center">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>

                  {/* Item Specs and Controls */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <h4 className="font-heading font-bold text-xs text-brand-black leading-tight line-clamp-2">
                        {item.name}
                      </h4>
                      <p className="text-[10px] text-zinc-400 font-heading uppercase font-semibold mt-1">
                        Finish: {item.finish}
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-2">
                      {/* Quantity Toggles */}
                      <div className="flex items-center border border-gray-300">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="p-1 hover:bg-gray-100 text-gray-600 transition-colors"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="px-3 py-0.5 text-xs font-heading font-bold text-brand-black">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          disabled={item.quantity >= item.stock}
                          className="p-1 hover:bg-gray-100 text-gray-600 disabled:opacity-30 transition-colors"
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>

                      {/* Price / Delete */}
                      <div className="flex items-center space-x-3">
                        <span className="font-heading font-bold text-sm text-brand-black">
                          {formatCurrency(item.price * item.quantity)}
                        </span>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-gray-400 hover:text-brand-red transition-colors"
                          title="Remove item"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Drawer Footer Details */}
          {cartItems.length > 0 && (
            <div className="p-6 bg-surface-light border-t border-gray-200 space-y-4">
              <div className="flex justify-between items-end">
                <span className="text-xs font-heading font-semibold text-brand-black uppercase tracking-wider">
                  Subtotal
                </span>
                <span className="font-heading font-bold text-lg text-brand-black">
                  {formatCurrency(cartTotal)}
                </span>
              </div>
              <p className="text-[11px] font-body text-gray-500">
                Shipping and taxes calculated at checkout. Industrial bulk order discounts apply.
              </p>
              
              <div className="grid grid-cols-2 gap-3 pt-2">
                <button
                  onClick={clearCart}
                  className="px-4 py-3 bg-white border border-gray-300 text-xs font-heading font-semibold uppercase tracking-wider text-gray-600 hover:bg-gray-50 hover:text-brand-red transition-colors duration-200"
                >
                  Clear Cart
                </button>
                <Button onClick={handleCheckout}>
                  Checkout
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
