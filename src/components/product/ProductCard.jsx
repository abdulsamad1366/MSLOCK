import React from 'react';
import { Link } from 'react-router-dom';
import { Star, ShoppingCart } from 'lucide-react';
import { useCart } from '../../hooks/useCart';
import { formatCurrency } from '../../utils/formatters';
import { Badge } from '../common/Badge';

export const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 !== 0;

    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        stars.push(<Star key={i} className="w-3.5 h-3.5 fill-brand-gold text-brand-gold" />);
      } else if (i === fullStars + 1 && hasHalf) {
        stars.push(
          <div key={i} className="relative inline-block w-3.5 h-3.5">
            <Star className="absolute top-0 left-0 w-3.5 h-3.5 text-gray-300" />
            <div className="absolute top-0 left-0 overflow-hidden w-[50%] h-3.5">
              <Star className="w-3.5 h-3.5 fill-brand-gold text-brand-gold" />
            </div>
          </div>
        );
      } else {
        stars.push(<Star key={i} className="w-3.5 h-3.5 text-gray-300" />);
      }
    }
    return stars;
  };

  const getFinishVariant = (finish) => {
    switch (finish) {
      case 'Gold/Brass':
        return 'gold';
      case 'Black Matte':
        return 'black';
      default:
        return 'gray';
    }
  };

  return (
    <article className="group bg-surface-white border border-gray-200 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col h-full transform hover:-translate-y-1">
      
      {/* Product Image Panel with white background */}
      <div className="relative aspect-square w-full bg-white overflow-hidden p-6 border-b border-gray-100 flex items-center justify-center">
        <img
          src={product.image}
          alt={product.name}
          className="max-h-full max-w-full object-contain transform group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
        
        {/* Absolute badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          <Badge text={product.finish} variant={getFinishVariant(product.finish)} />
          {product.stock <= 10 && (
            <Badge text={`Only ${product.stock} Left`} variant="red" />
          )}
        </div>
      </div>

      {/* Product Details Panel */}
      <div className="p-5 flex flex-col flex-grow">
        
        {/* Category Label */}
        <span className="text-[10px] font-heading font-semibold text-zinc-400 uppercase tracking-widest mb-1.5">
          {product.category.replace('-', ' ')}
        </span>

        {/* Product Title Link */}
        <Link to={`/shop/${product.id}`} className="hover:text-brand-red transition-colors duration-200">
          <h3 className="font-heading font-bold text-sm text-brand-black leading-snug line-clamp-2 h-10 mb-2">
            {product.name}
          </h3>
        </Link>

        {/* Rating and Price */}
        <div className="mt-auto pt-4 border-t border-gray-100 flex items-center justify-between">
          <div className="flex flex-col">
            <div className="flex items-center space-x-1 mb-1">
              {renderStars(product.rating)}
              <span className="text-[10px] font-body text-gray-500 font-medium ml-1">
                ({product.rating})
              </span>
            </div>
            <span className="font-heading font-bold text-base text-brand-black">
              {formatCurrency(product.price)}
            </span>
          </div>

          {/* Cart Add Button */}
          <button
            onClick={() => addToCart(product, 1)}
            disabled={product.stock === 0}
            className="p-3 bg-brand-black text-brand-gold hover:bg-brand-red hover:text-white disabled:bg-gray-200 disabled:text-gray-400 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-brand-gold"
            title={product.stock === 0 ? "Out of Stock" : "Quick Add to Cart"}
          >
            <ShoppingCart className="w-4 h-4" />
          </button>
        </div>
      </div>

    </article>
  );
};
