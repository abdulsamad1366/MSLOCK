import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { products } from '../../data/products';
import { categories } from '../../data/categories';
import { ProductCard } from '../../components/product/ProductCard';
import { CategoryCircle } from '../../components/product/CategoryCircle';
import { SlidersHorizontal, RotateCcw, Search } from 'lucide-react';

export const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get('category');

  // Filters State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(categoryParam || '');
  const [selectedFinish, setSelectedFinish] = useState('');
  const [sortBy, setSortBy] = useState('featured');

  // Update category selection if query param changes
  useEffect(() => {
    setSelectedCategory(categoryParam || '');
  }, [categoryParam]);

  const handleCategorySelect = (categoryId) => {
    const nextCategory = selectedCategory === categoryId ? '' : categoryId;
    setSelectedCategory(nextCategory);
    
    // Update URL Search Parameter
    if (nextCategory) {
      setSearchParams({ category: nextCategory });
    } else {
      setSearchParams({});
    }
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('');
    setSelectedFinish('');
    setSortBy('featured');
    setSearchParams({});
  };

  // Filter & Sort Logic
  const filteredProducts = products
    .filter((prod) => {
      const matchSearch = prod.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          prod.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchCategory = selectedCategory ? prod.category === selectedCategory : true;
      const matchFinish = selectedFinish ? prod.finish === selectedFinish : true;
      return matchSearch && matchCategory && matchFinish;
    })
    .sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0; // Default Featured (original order)
    });

  return (
    <main className="bg-surface-light min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="mb-10">
          <h1 className="font-heading font-bold text-3xl uppercase tracking-wider text-brand-black mb-1">
            Official Catalog
          </h1>
          <p className="font-body text-xs sm:text-sm text-gray-500">
            Discover architectural grade door levers, secure lock systems, and custom brass cabinet hardware.
          </p>
        </div>

        {/* Circular Categories Bar */}
        <section className="mb-12 bg-white p-8 border border-gray-200">
          <h2 className="font-heading font-semibold text-xs uppercase tracking-wider text-gray-500 mb-6 text-center">
            Select Department
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-12">
            {categories.map((cat) => (
              <CategoryCircle
                key={cat.id}
                category={cat}
                isActive={selectedCategory === cat.id}
                onClick={handleCategorySelect}
              />
            ))}
          </div>
        </section>

        {/* Catalog Control Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Left Column: Sidebar Filters */}
          <aside className="bg-white p-6 border border-gray-200 h-fit space-y-8">
            <div className="flex items-center justify-between border-b border-gray-100 pb-4">
              <span className="font-heading font-bold text-xs uppercase tracking-wider text-brand-black flex items-center space-x-2">
                <SlidersHorizontal className="h-4 w-4 text-brand-gold" />
                <span>Filters</span>
              </span>
              <button
                onClick={handleResetFilters}
                className="text-2xs font-heading uppercase text-brand-red font-semibold hover:text-brand-red-dark flex items-center space-x-1"
                title="Reset all filters"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset</span>
              </button>
            </div>

            {/* Keyword Search */}
            <div className="space-y-2">
              <label className="block text-[11px] font-heading font-semibold uppercase tracking-wider text-brand-black">
                Search Hardware
              </label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="e.g. Mortise, Brass..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-3 py-2.5 pl-9 bg-surface-white border border-gray-300 font-body text-xs text-brand-black focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold"
                />
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              </div>
            </div>

            {/* Finish Filter */}
            <div className="space-y-3">
              <label className="block text-[11px] font-heading font-semibold uppercase tracking-wider text-brand-black">
                Finish Material
              </label>
              <div className="flex flex-col space-y-2.5">
                {[
                  { id: 'Gold/Brass', label: 'Gold / Brass Finish' },
                  { id: 'Silver/Chrome', label: 'Silver / Chrome Finish' },
                  { id: 'Black Matte', label: 'Black Matte Finish' },
                ].map((finish) => (
                  <label key={finish.id} className="flex items-center space-x-2.5 text-xs text-gray-600 font-body cursor-pointer">
                    <input
                      type="radio"
                      name="finish"
                      checked={selectedFinish === finish.id}
                      onChange={() => setSelectedFinish(finish.id)}
                      className="h-4 w-4 text-brand-red focus:ring-brand-red border-gray-300 rounded-none"
                    />
                    <span>{finish.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Sort Control */}
            <div className="space-y-2">
              <label className="block text-[11px] font-heading font-semibold uppercase tracking-wider text-brand-black">
                Sort By
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-3 py-2.5 bg-surface-white border border-gray-300 font-body text-xs text-brand-black focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold"
              >
                <option value="featured">Featured Hardware</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Top Customer Rated</option>
              </select>
            </div>
          </aside>

          {/* Right Column: Products Grid */}
          <div className="lg:col-span-3">
            
            {/* Grid Stats Header */}
            <div className="bg-white border border-gray-200 p-4 mb-6 flex items-center justify-between">
              <span className="text-xs font-body text-gray-500">
                Showing <strong className="text-brand-black">{filteredProducts.length}</strong> Products
              </span>
              <div className="flex items-center space-x-2">
                {selectedCategory && (
                  <span className="text-3xs uppercase font-heading font-bold bg-gray-100 text-gray-700 px-2 py-1">
                    Cat: {selectedCategory.replace('-', ' ')}
                  </span>
                )}
                {selectedFinish && (
                  <span className="text-3xs uppercase font-heading font-bold bg-gray-100 text-gray-700 px-2 py-1">
                    Finish: {selectedFinish}
                  </span>
                )}
              </div>
            </div>

            {/* Catalog Grid */}
            {filteredProducts.length === 0 ? (
              <div className="bg-white border border-gray-200 p-12 text-center flex flex-col items-center justify-center space-y-4">
                <SlidersHorizontal className="h-12 w-12 text-gray-300" />
                <h3 className="font-heading font-bold text-sm uppercase tracking-wider text-brand-black">
                  No Hardware Found
                </h3>
                <p className="text-xs text-gray-500 font-body max-w-sm">
                  We couldn't find any products matching your specific combinations. Reset filters to view all catalog items.
                </p>
                <button
                  onClick={handleResetFilters}
                  className="px-4 py-2 bg-brand-black text-brand-gold hover:bg-brand-red hover:text-white transition-colors text-xs font-heading font-semibold uppercase tracking-wider"
                >
                  View All Products
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((prod) => (
                  <ProductCard key={prod.id} product={prod} />
                ))}
              </div>
            )}

          </div>

        </div>

      </div>
    </main>
  );
};
