import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, ShieldAlert } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-brand-black text-gray-400 font-body py-16 border-t-4 border-brand-gold">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <h3 className="font-heading font-bold text-white tracking-widest text-lg">
              MALIK HARDWARE
            </h3>
            <p className="text-xs text-gray-400 uppercase tracking-widest">
              Established 1972
            </p>
            <p className="text-sm leading-relaxed text-gray-400">
              For over five decades, Malik Hardware has provided premium architectural locks, solid brass handles, and heavy security systems to residential and B2B commercial clients.
            </p>
            <div className="flex items-center space-x-2 text-xs text-brand-gold font-heading tracking-widest uppercase">
              <ShieldAlert className="h-4 w-4 text-brand-gold" />
              <span>Industrial Security Standard</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-semibold text-white uppercase tracking-wider text-xs mb-6 border-b border-zinc-800 pb-2">
              Departments
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/shop?category=door-handles" className="hover:text-brand-gold transition-colors duration-200">
                  Door Handles & Levers
                </Link>
              </li>
              <li>
                <Link to="/shop?category=security-locks" className="hover:text-brand-gold transition-colors duration-200">
                  Deadbolts & Padlocks
                </Link>
              </li>
              <li>
                <Link to="/shop?category=cabinet-hardware" className="hover:text-brand-gold transition-colors duration-200">
                  Cabinet Pulls & Knobs
                </Link>
              </li>
              <li>
                <Link to="/shop?category=smart-locks" className="hover:text-brand-gold transition-colors duration-200">
                  Smart Biometrics
                </Link>
              </li>
            </ul>
          </div>

          {/* Showroom Hours */}
          <div>
            <h4 className="font-heading font-semibold text-white uppercase tracking-wider text-xs mb-6 border-b border-zinc-800 pb-2">
              Showroom Hours
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex justify-between">
                <span>Monday - Friday</span>
                <span className="text-white">8:00 AM - 6:00 PM</span>
              </li>
              <li className="flex justify-between">
                <span>Saturday</span>
                <span className="text-white">9:00 AM - 4:00 PM</span>
              </li>
              <li className="flex justify-between">
                <span>Sunday</span>
                <span className="text-brand-red font-semibold uppercase tracking-wider text-xs">Closed</span>
              </li>
              <li className="text-xs text-zinc-500 pt-2">
                Emergency locksmith service available 24/7.
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="font-heading font-semibold text-white uppercase tracking-wider text-xs mb-6 border-b border-zinc-800 pb-2">
              Headquarters
            </h4>
            <ul className="space-y-3.5 text-sm">
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-brand-gold shrink-0 mt-0.5" />
                <span>1972 Malik Tower, Market Road, Chowk Square, ND-110001</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-brand-gold shrink-0" />
                <span className="text-white font-semibold">+1 (800) 555-LOCK</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-brand-gold shrink-0" />
                <a href="mailto:support@malikhardware.com" className="hover:text-brand-gold transition-colors">
                  support@malikhardware.com
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Footer Base */}
        <div className="pt-8 border-t border-zinc-800 flex flex-col md:flex-row items-center justify-between text-xs">
          <p className="mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} Malik Hardware Private Ltd. All Rights Reserved.
          </p>
          <div className="flex space-x-6">
            <Link to="/about" className="hover:text-brand-gold transition-colors">History</Link>
            <Link to="/partner" className="hover:text-brand-gold transition-colors">B2B Portal</Link>
            <Link to="/admin/login" className="hover:text-brand-gold transition-colors">Admin Area</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
