import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { products } from '../../data/products';
import { useCart } from '../../hooks/useCart';
import { formatCurrency } from '../../utils/formatters';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { Star, ShieldAlert, Heart, ArrowLeft, Plus, Minus, CheckCircle } from 'lucide-react';

export const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');

  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center space-y-6">
        <ShieldAlert className="h-16 w-16 text-brand-red mx-auto stroke-[1.5]" />
        <h2 className="font-heading font-bold text-xl uppercase tracking-wider text-brand-black">
          Product Not Found
        </h2>
        <p className="text-sm font-body text-gray-500 max-w-sm mx-auto">
          The requested hardware item could not be retrieved from our inventory catalog. It may have been discontinued or restocked under a different item reference.
        </p>
        <Link to="/shop">
          <Button variant="outline">Back to Catalog</Button>
        </Link>
      </div>
    );
  }

  const handleQtyChange = (val) => {
    const nextQty = quantity + val;
    if (nextQty >= 1 && nextQty <= product.stock) {
      setQuantity(nextQty);
    }
  };

  const handleAdd = () => {
    addToCart(product, quantity);
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        stars.push(<Star key={i} className="w-4 h-4 fill-brand-gold text-brand-gold" />);
      } else {
        stars.push(<Star key={i} className="w-4 h-4 text-gray-300" />);
      }
    }
    return stars;
  };

  return (
    <main className="bg-surface-light min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Navigation Breadcrumb */}
        <div className="mb-8">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center space-x-2 text-xs font-heading font-semibold text-gray-500 hover:text-brand-red uppercase tracking-wider transition-colors focus:outline-none"
          >
            <ArrowLeft className="h-4.5 w-4.5" />
            <span>Go Back</span>
          </button>
        </div>

        {/* Product Layout Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 bg-white border border-gray-200 p-6 sm:p-10">
          
          {/* Left Column: Image Box */}
          <div className="aspect-square w-full bg-white border border-gray-150 p-10 flex items-center justify-center relative">
            <img
              src={product.image}
              alt={product.name}
              className="max-h-full max-w-full object-contain"
            />
            <div className="absolute top-4 left-4">
              <Badge text={product.finish} variant={product.finish === 'Gold/Brass' ? 'gold' : product.finish === 'Black Matte' ? 'black' : 'gray'} />
            </div>
          </div>

          {/* Right Column: Spec Sheet & Checkout Setup */}
          <div className="flex flex-col justify-between">
            
            {/* Title Block */}
            <div className="space-y-4">
              <span className="text-2xs font-heading font-semibold text-brand-gold uppercase tracking-widest block">
                Malik Catalog Reference · {product.id.toUpperCase()}
              </span>
              <h1 className="font-heading font-bold text-2xl sm:text-3xl text-brand-black leading-tight uppercase">
                {product.name}
              </h1>

              {/* Rating and Reviews */}
              <div className="flex items-center space-x-3 py-2 border-b border-gray-100">
                <div className="flex items-center space-x-1">
                  {renderStars(product.rating)}
                </div>
                <span className="text-xs font-body font-medium text-gray-500">
                  {product.rating} Out of 5.0 (Mock Verified Rating)
                </span>
              </div>

              {/* Price Label */}
              <div className="py-2">
                <span className="text-2xl font-heading font-bold text-brand-red">
                  {formatCurrency(product.price)}
                </span>
                <span className="text-xs font-body text-gray-400 ml-2">Excl. taxes & custom shipping fees</span>
              </div>
            </div>

            {/* Inventory Status indicator */}
            <div className="my-6 space-y-3">
              <div className="flex items-center space-x-2 text-xs font-body text-gray-600">
                <CheckCircle className="h-4.5 w-4.5 text-green-600" />
                <span>Stock Availability: <strong>{product.stock} units available</strong></span>
              </div>
              <div className="flex items-center space-x-2 text-xs font-body text-gray-600">
                <ShieldAlert className="h-4.5 w-4.5 text-brand-gold" />
                <span>Quality Standard: <strong>Locksmith Approved For Residential & Commercial Projects</strong></span>
              </div>
            </div>

            {/* Add to Cart Actions */}
            <div className="border-t border-b border-gray-100 py-6 flex flex-col sm:flex-row items-center gap-4">
              
              {/* Quantity Selector Panel */}
              <div className="flex items-center border border-gray-300">
                <button
                  onClick={() => handleQtyChange(-1)}
                  disabled={quantity <= 1}
                  className="p-3 hover:bg-gray-100 text-gray-600 disabled:opacity-30 transition-colors focus:outline-none"
                  aria-label="Decrease quantity"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="px-6 py-2 text-sm font-heading font-bold text-brand-black min-w-[40px] text-center select-none">
                  {quantity}
                </span>
                <button
                  onClick={() => handleQtyChange(1)}
                  disabled={quantity >= product.stock}
                  className="p-3 hover:bg-gray-100 text-gray-600 disabled:opacity-30 transition-colors focus:outline-none"
                  aria-label="Increase quantity"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              {/* Action Buttons */}
              <div className="flex-1 w-full flex items-center gap-3">
                <Button
                  variant="primary"
                  className="flex-1 py-3.5"
                  disabled={product.stock === 0}
                  onClick={handleAdd}
                >
                  {product.stock === 0 ? "Out of Stock" : "Add to Order"}
                </Button>
                <button
                  className="p-3.5 border-2 border-brand-black hover:bg-brand-black hover:text-white transition-colors duration-300 text-brand-black focus:outline-none"
                  title="Add to Wishlist"
                  onClick={() => alert("Added to mock wishlist!")}
                >
                  <Heart className="h-5 w-5" />
                </button>
              </div>

            </div>

            {/* Product Tabs (Specs vs Details) */}
            <div className="mt-8">
              <div className="flex border-b border-gray-200">
                <button
                  onClick={() => setActiveTab('description')}
                  className={`py-2.5 px-4 font-heading text-xs uppercase tracking-wider font-semibold border-b-2 transition-colors focus:outline-none ${
                    activeTab === 'description'
                      ? 'border-brand-gold text-brand-black'
                      : 'border-transparent text-gray-500 hover:text-brand-black'
                  }`}
                >
                  Description
                </button>
                <button
                  onClick={() => setActiveTab('specs')}
                  className={`py-2.5 px-4 font-heading text-xs uppercase tracking-wider font-semibold border-b-2 transition-colors focus:outline-none ${
                    activeTab === 'specs'
                      ? 'border-brand-gold text-brand-black'
                      : 'border-transparent text-gray-500 hover:text-brand-black'
                  }`}
                >
                  Technical Specifications
                </button>
              </div>

              <div className="py-4 text-xs font-body leading-relaxed text-gray-600">
                {activeTab === 'description' && (
                  <p>{product.description}</p>
                )}
                {activeTab === 'specs' && (
                  <table className="w-full text-left border-collapse">
                    <tbody>
                      {Object.entries(product.specs).map(([key, value]) => (
                        <tr key={key} className="border-b border-gray-100 last:border-b-0">
                          <td className="py-2 font-heading font-semibold uppercase tracking-wider text-brand-black text-[10px] w-1/3">
                            {key.replace(/([A-Z])/g, ' $1')}
                          </td>
                          <td className="py-2 text-gray-600 font-body">
                            {value}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            </div>

          </div>

        </div>

      </div>
    </main>
  );
};
