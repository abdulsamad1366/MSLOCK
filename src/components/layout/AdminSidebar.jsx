import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { LayoutDashboard, Package, ShoppingBag, LogOut, Home } from 'lucide-react';

export const AdminSidebar = () => {
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navLinkStyle = ({ isActive }) =>
    `flex items-center space-x-3 px-4 py-3 text-sm font-heading font-medium tracking-wide uppercase transition-colors duration-200 ${
      isActive
        ? 'bg-brand-red text-white'
        : 'text-gray-300 hover:bg-zinc-800 hover:text-white'
    }`;

  return (
    <aside className="w-64 bg-brand-black text-white flex flex-col h-screen sticky top-0 border-r border-zinc-800 shrink-0">
      
      {/* Header / Brand info */}
      <div className="p-6 border-b border-zinc-800">
        <h2 className="font-heading font-bold text-base tracking-wider leading-none text-white mb-1">
          MALIK HARDWARE
        </h2>
        <span className="text-[10px] font-heading font-semibold text-brand-gold uppercase tracking-widest">
          Admin Portal
        </span>
        <div className="mt-4 bg-zinc-800/50 p-3 flex flex-col">
          <span className="text-[10px] font-heading text-zinc-500 uppercase tracking-wider">
            Operator
          </span>
          <span className="text-sm font-body text-brand-gold font-semibold truncate">
            {user?.username || 'Administrator'}
          </span>
        </div>
      </div>

      {/* Nav Links */}
      <nav className="flex-1 py-6 space-y-1">
        <NavLink to="/admin" end className={navLinkStyle}>
          <LayoutDashboard className="h-5 w-5" />
          <span>Dashboard</span>
        </NavLink>
        <NavLink to="/admin/products" className={navLinkStyle}>
          <Package className="h-5 w-5" />
          <span>Inventory</span>
        </NavLink>
        <NavLink to="/admin/orders" className={navLinkStyle}>
          <ShoppingBag className="h-5 w-5" />
          <span>Orders</span>
        </NavLink>
      </nav>

      {/* Footer / Actions */}
      <div className="p-4 border-t border-zinc-800 space-y-2">
        <NavLink
          to="/"
          className="flex items-center space-x-3 px-4 py-3 text-xs font-heading uppercase text-brand-gold hover:bg-zinc-800 transition-colors"
        >
          <Home className="h-4.5 w-4.5" />
          <span>View Public Store</span>
        </NavLink>
        <button
          onClick={handleLogout}
          className="w-full flex items-center space-x-3 px-4 py-3 text-xs font-heading uppercase text-brand-red hover:bg-red-950/20 transition-colors"
        >
          <LogOut className="h-4.5 w-4.5" />
          <span>Logout Portal</span>
        </button>
      </div>

    </aside>
  );
};
