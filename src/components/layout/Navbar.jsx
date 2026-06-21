import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useCart } from '../../hooks/useCart';
import { useAuth } from '../../hooks/useAuth';
import { ShoppingCart, User, Lock, Menu, X, LogOut } from 'lucide-react';

export const Navbar = () => {
  const { cartCount, setIsCartOpen } = useCart();
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const activeLinkStyle = ({ isActive }) =>
    `font-heading text-xs uppercase tracking-widest font-semibold transition-colors duration-200 border-b-2 py-1 ${
      isActive
        ? 'border-brand-gold text-brand-gold'
        : 'border-transparent text-white hover:text-brand-gold'
    }`;

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-40 bg-brand-red text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Section */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="flex flex-col">
              <span className="font-heading font-bold text-lg sm:text-xl tracking-wider leading-none">
                MALIK HARDWARE
              </span>
              <span className="font-heading text-[10px] text-brand-gold tracking-widest uppercase font-semibold mt-1">
                ESTABLISHED 1972
              </span>
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex space-x-8">
            <NavLink to="/" className={activeLinkStyle}>
              Home
            </NavLink>
            <NavLink to="/shop" className={activeLinkStyle}>
              Shop
            </NavLink>
            <NavLink to="/about" className={activeLinkStyle}>
              About
            </NavLink>
            <NavLink to="/partner" className={activeLinkStyle}>
              B2B Partner
            </NavLink>
            <NavLink to="/blog" className={activeLinkStyle}>
              Blog
            </NavLink>
          </nav>

          {/* Action Bar (Cart & Auth) */}
          <div className="hidden md:flex items-center space-x-6">
            
            {/* Cart Trigger */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 text-white hover:text-brand-gold transition-colors duration-200 focus:outline-none"
              aria-label="Shopping Cart"
            >
              <ShoppingCart className="h-6 w-6" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-brand-gold text-brand-black text-xs font-heading font-bold rounded-full h-5 w-5 flex items-center justify-center border-2 border-brand-red animate-pulse">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Auth / Admin Navigation */}
            {isAuthenticated ? (
              <div className="flex items-center space-x-4 border-l border-red-700 pl-6">
                <div className="flex flex-col items-end">
                  <span className="text-xs font-heading font-semibold text-brand-gold uppercase tracking-wider">
                    {user.role === 'admin' ? 'Administrator' : 'Customer'}
                  </span>
                  <span className="text-2xs font-body opacity-80">{user.username}</span>
                </div>

                {user.role === 'admin' && (
                  <Link
                    to="/admin"
                    className="p-2 bg-brand-black text-brand-gold hover:bg-brand-gold hover:text-brand-black transition-colors duration-200 text-xs font-heading font-semibold flex items-center space-x-1 uppercase"
                  >
                    <Lock className="h-3.5 w-3.5" />
                    <span>Portal</span>
                  </Link>
                )}

                <button
                  onClick={handleLogout}
                  className="p-2 text-white hover:text-brand-gold transition-colors duration-200 focus:outline-none"
                  title="Logout"
                >
                  <LogOut className="h-5 w-5" />
                </button>
              </div>
            ) : (
              <Link
                to="/admin/login"
                className="flex items-center space-x-2 text-xs font-heading font-semibold uppercase tracking-wider hover:text-brand-gold transition-colors duration-200 border-l border-red-700 pl-6"
              >
                <User className="h-5 w-5" />
                <span>Admin Login</span>
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center space-x-4">
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 text-white hover:text-brand-gold transition-colors focus:outline-none"
              aria-label="Shopping Cart"
            >
              <ShoppingCart className="h-6 w-6" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-brand-gold text-brand-black text-3xs font-heading font-bold rounded-full h-4 w-4 flex items-center justify-center border border-brand-red">
                  {cartCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-white hover:text-brand-gold focus:outline-none"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-brand-red border-t border-red-700 px-4 pt-2 pb-6 space-y-3">
          <NavLink
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-sm font-heading uppercase font-semibold text-white hover:text-brand-gold py-2"
          >
            Home
          </NavLink>
          <NavLink
            to="/shop"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-sm font-heading uppercase font-semibold text-white hover:text-brand-gold py-2"
          >
            Shop
          </NavLink>
          <NavLink
            to="/about"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-sm font-heading uppercase font-semibold text-white hover:text-brand-gold py-2"
          >
            About
          </NavLink>
          <NavLink
            to="/partner"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-sm font-heading uppercase font-semibold text-white hover:text-brand-gold py-2"
          >
            B2B Partner
          </NavLink>
          <NavLink
            to="/blog"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-sm font-heading uppercase font-semibold text-white hover:text-brand-gold py-2"
          >
            Blog
          </NavLink>
          
          <div className="pt-4 border-t border-red-700 flex flex-col space-y-3">
            {isAuthenticated ? (
              <div className="flex flex-col space-y-2">
                <div className="text-xs text-brand-gold font-heading uppercase">
                  Logged in as {user.username} ({user.role})
                </div>
                {user.role === 'admin' && (
                  <Link
                    to="/admin"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center space-x-2 bg-brand-black text-brand-gold text-xs uppercase font-heading font-semibold p-3 justify-center"
                  >
                    <Lock className="h-4 w-4" />
                    <span>Admin Portal</span>
                  </Link>
                )}
                <button
                  onClick={() => {
                    handleLogout();
                    setMobileMenuOpen(false);
                  }}
                  className="flex items-center space-x-2 border border-white text-white hover:bg-white hover:text-brand-red text-xs uppercase font-heading font-semibold p-3 justify-center"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <Link
                to="/admin/login"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center space-x-2 border border-white text-white hover:bg-white hover:text-brand-red text-xs uppercase font-heading font-semibold p-3 justify-center"
              >
                <User className="h-4 w-4" />
                <span>Admin Login</span>
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
