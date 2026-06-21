import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ShieldCheck, Truck, Award, Hammer, ArrowRight } from 'lucide-react';
import { products } from '../../data/products';
import { categories } from '../../data/categories';
import { ProductCard } from '../../components/product/ProductCard';
import { CategoryCircle } from '../../components/product/CategoryCircle';
import { Button } from '../../components/common/Button';

export const Home = () => {
  const navigate = useNavigate();
  const featuredProducts = products.slice(0, 4);

  const handleCategoryClick = (categoryId) => {
    navigate(`/shop?category=${categoryId}`);
  };

  return (
    <div className="bg-surface-light min-h-screen">
      
      {/* Premium Hero Section with bg-black/60 overlay */}
      <section className="relative h-[550px] bg-zinc-950 flex items-center justify-center overflow-hidden">
        {/* Background Decorative SVG Graphic simulating industrial blueprint lines */}
        <div className="absolute inset-0 opacity-15">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="%23FFFFFF" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
            <circle cx="80%" cy="40%" r="250" fill="none" stroke="%23D32F2F" strokeWidth="2" opacity="0.3"/>
            <circle cx="80%" cy="40%" r="350" fill="none" stroke="%23C5A059" strokeWidth="1" opacity="0.2"/>
          </svg>
        </div>

        {/* The bg-black/60 overlay for readability */}
        <div className="absolute inset-0 bg-black/60 z-10" />

        {/* Hero Content */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-20 text-center text-white">
          <span className="font-heading text-xs sm:text-sm text-brand-gold uppercase tracking-widest font-bold block mb-3">
            Architectural Authority & Security · Since 1972
          </span>
          <h1 className="font-heading font-bold text-3xl sm:text-5xl lg:text-6xl tracking-tight uppercase leading-tight max-w-4xl mx-auto mb-6">
            PREMIUM INDUSTRIAL LOCKS & DESIGNER HANDLES
          </h1>
          <p className="font-body text-sm sm:text-lg max-w-2xl mx-auto text-gray-300 leading-relaxed mb-8">
            Forged in elegance, engineered for security. Explore our curated collections of solid brass pulls, brushed chrome entry deadbolts, and cutting-edge biometric locks.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Button variant="primary" size="lg" onClick={() => navigate('/shop')}>
              Explore Catalog
            </Button>
            <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-brand-black" onClick={() => navigate('/partner')}>
              Partner Program
            </Button>
          </div>
        </div>
      </section>

      {/* Trust Highlights Section */}
      <section className="bg-brand-black text-white py-8 border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            <div className="flex flex-col items-center p-3">
              <ShieldCheck className="h-8 w-8 text-brand-gold mb-2" />
              <span className="font-heading text-xs font-semibold uppercase tracking-wider text-white">ANSI Grade 1 Certified</span>
              <span className="text-[10px] text-gray-400 font-body mt-1">Highest Security Grade</span>
            </div>
            <div className="flex flex-col items-center p-3">
              <Award className="h-8 w-8 text-brand-gold mb-2" />
              <span className="font-heading text-xs font-semibold uppercase tracking-wider text-white">Legacy Since 1972</span>
              <span className="text-[10px] text-gray-400 font-body mt-1">50+ Years Trust</span>
            </div>
            <div className="flex flex-col items-center p-3">
              <Hammer className="h-8 w-8 text-brand-gold mb-2" />
              <span className="font-heading text-xs font-semibold uppercase tracking-wider text-white">Solid Brass Metallurgy</span>
              <span className="text-[10px] text-gray-400 font-body mt-1">Resistant to Wear</span>
            </div>
            <div className="flex flex-col items-center p-3">
              <Truck className="h-8 w-8 text-brand-gold mb-2" />
              <span className="font-heading text-xs font-semibold uppercase tracking-wider text-white">Global Cargo Delivery</span>
              <span className="text-[10px] text-gray-400 font-body mt-1">Bulk Freight Available</span>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Department Circle Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-10">
          <h2 className="font-heading font-bold text-2xl uppercase tracking-wider text-brand-black mb-2">
            Browse by Department
          </h2>
          <div className="w-12 h-1 bg-brand-gold mx-auto mb-4" />
          <p className="font-body text-sm text-gray-600 max-w-md mx-auto">
            Choose a premium segment category below to discover custom hardware solutions.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-16">
          {categories.map((cat) => (
            <CategoryCircle
              key={cat.id}
              category={cat}
              isActive={false}
              onClick={handleCategoryClick}
            />
          ))}
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="bg-white py-16 border-t border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between mb-10">
            <div>
              <h2 className="font-heading font-bold text-2xl uppercase tracking-wider text-brand-black mb-2">
                Featured Hardware Releases
              </h2>
              <div className="w-12 h-1 bg-brand-gold mb-4" />
            </div>
            <Link
              to="/shop"
              className="group flex items-center space-x-2 text-xs font-heading font-semibold text-brand-red uppercase tracking-wider hover:text-brand-red-dark transition-colors duration-200"
            >
              <span>View Full Catalog</span>
              <ArrowRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((prod) => (
              <ProductCard key={prod.id} product={prod} />
            ))}
          </div>
        </div>
      </section>

      {/* Industrial Heritage Teaser Banner */}
      <section className="bg-brand-black text-white py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="font-heading font-bold text-2xl sm:text-3xl uppercase tracking-widest text-brand-gold mb-4">
            SPECIFYING SECURE BUILDINGS FOR OVER HALF A CENTURY
          </h2>
          <p className="font-body text-sm sm:text-base text-gray-300 leading-relaxed max-w-2xl mx-auto mb-8">
            From industrial warehouses to residential luxury towers, Malik Hardware crafts door hardware with strict metallurgical tolerances and premium styling.
          </p>
          <Button variant="accent" size="md" onClick={() => navigate('/about')}>
            Read Our Legacy Story
          </Button>
        </div>
      </section>

    </div>
  );
};
