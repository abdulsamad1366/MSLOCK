import React from 'react';
import { AdminSidebar } from '../../components/layout/AdminSidebar';
import { formatCurrency } from '../../utils/formatters';
import { products } from '../../data/products';
import { PackageOpen, DollarSign, Users, ShieldAlert, ArrowUpRight, TrendingUp } from 'lucide-react';

export const Dashboard = () => {
  // Mock Stats
  const revenue = 14850.00;
  const pendingOrders = 3;
  const activeProducts = products.length;
  const partnerApps = 12;

  // Filter low stock
  const lowStockProducts = products.filter((p) => p.stock <= 10);

  // Recent Orders Mock
  const recentOrders = [
    { id: 'ORD-8821', client: 'Alpha Architects', total: 2450.00, status: 'Processing', date: 'Jun 21, 2026' },
    { id: 'ORD-8820', client: 'Express Locksmiths', total: 320.00, status: 'Shipped', date: 'Jun 20, 2026' },
    { id: 'ORD-8819', client: 'Bashir Residential', total: 125.00, status: 'Completed', date: 'Jun 19, 2026' },
  ];

  return (
    <div className="min-h-screen bg-surface-light flex">
      {/* Sidebar Navigation */}
      <AdminSidebar />

      {/* Main Panel Content */}
      <main className="flex-grow p-8 overflow-y-auto">
        
        {/* Header Title */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-gray-200 pb-6 mb-8">
          <div>
            <h1 className="font-heading font-bold text-2xl uppercase tracking-wider text-brand-black">
              System Dashboard
            </h1>
            <p className="font-body text-xs text-gray-500">
              Operational metrics audit, inventory status logs, and transaction pipelines.
            </p>
          </div>
          <div className="mt-4 sm:mt-0 bg-white p-3 border border-gray-250 flex items-center space-x-2 text-xs font-heading font-semibold text-brand-black">
            <span className="w-2.5 h-2.5 bg-green-500 rounded-full animate-ping" />
            <span>Secure Server Core: ONLINE</span>
          </div>
        </div>

        {/* Stats Grid Widgets */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          
          <div className="bg-white p-5 border border-gray-200 shadow-sm flex items-center justify-between">
            <div>
              <span className="text-[10px] font-heading font-bold text-zinc-400 uppercase tracking-widest block mb-1">
                Net Revenue
              </span>
              <span className="font-heading font-bold text-xl text-brand-black">
                {formatCurrency(revenue)}
              </span>
              <span className="text-[10px] text-green-650 font-body flex items-center mt-1">
                <TrendingUp className="h-3.5 w-3.5 text-green-600 mr-1" />
                <span>+12.4% this month</span>
              </span>
            </div>
            <div className="p-3 bg-brand-gold/10 text-brand-gold">
              <DollarSign className="h-6 w-6" />
            </div>
          </div>

          <div className="bg-white p-5 border border-gray-200 shadow-sm flex items-center justify-between">
            <div>
              <span className="text-[10px] font-heading font-bold text-zinc-400 uppercase tracking-widest block mb-1">
                Active Listings
              </span>
              <span className="font-heading font-bold text-xl text-brand-black">
                {activeProducts} items
              </span>
              <span className="text-[10px] text-zinc-500 font-body mt-1 block">
                Catalog finishes sync active
              </span>
            </div>
            <div className="p-3 bg-zinc-100 text-brand-black">
              <PackageOpen className="h-6 w-6" />
            </div>
          </div>

          <div className="bg-white p-5 border border-gray-200 shadow-sm flex items-center justify-between">
            <div>
              <span className="text-[10px] font-heading font-bold text-zinc-400 uppercase tracking-widest block mb-1">
                Pending Orders
              </span>
              <span className="font-heading font-bold text-xl text-brand-red">
                {pendingOrders} orders
              </span>
              <span className="text-[10px] text-brand-red font-body mt-1 block">
                Require logistics shipping
              </span>
            </div>
            <div className="p-3 bg-brand-red/10 text-brand-red">
              <ShieldAlert className="h-6 w-6" />
            </div>
          </div>

          <div className="bg-white p-5 border border-gray-200 shadow-sm flex items-center justify-between">
            <div>
              <span className="text-[10px] font-heading font-bold text-zinc-400 uppercase tracking-widest block mb-1">
                Trade Partners
              </span>
              <span className="font-heading font-bold text-xl text-brand-black">
                {partnerApps} applications
              </span>
              <span className="text-[10px] text-brand-gold font-body mt-1 block">
                Pending license audits
              </span>
            </div>
            <div className="p-3 bg-brand-gold/10 text-brand-gold">
              <Users className="h-6 w-6" />
            </div>
          </div>

        </div>

        {/* Dashboard Grid split layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Recent Orders table - span 2 */}
          <div className="lg:col-span-2 bg-white border border-gray-200 p-6 shadow-sm">
            <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-4">
              <h2 className="font-heading font-bold text-xs uppercase tracking-wider text-brand-black">
                Recent Trade Orders
              </h2>
              <span className="text-[10px] font-body text-gray-500">Last 3 transactions</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-body border-collapse">
                <thead>
                  <tr className="border-b border-gray-200 text-zinc-400 font-heading font-bold uppercase tracking-wider">
                    <th className="pb-3 font-semibold">Ref</th>
                    <th className="pb-3 font-semibold">Contractor / Client</th>
                    <th className="pb-3 font-semibold">Total Price</th>
                    <th className="pb-3 font-semibold">Status</th>
                    <th className="pb-3 font-semibold">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {recentOrders.map((order) => (
                    <tr key={order.id} className="border-b border-gray-100 last:border-b-0 hover:bg-zinc-50">
                      <td className="py-3.5 font-heading font-bold text-brand-black">{order.id}</td>
                      <td className="py-3.5">{order.client}</td>
                      <td className="py-3.5 font-heading font-semibold text-brand-black">{formatCurrency(order.total)}</td>
                      <td className="py-3.5">
                        <span className={`px-2 py-0.5 font-heading text-[9px] font-bold uppercase tracking-wider ${
                          order.status === 'Completed' ? 'bg-green-100 text-green-700' :
                          order.status === 'Shipped' ? 'bg-blue-100 text-blue-700' :
                          'bg-yellow-100 text-yellow-700'
                        }`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="py-3.5 text-gray-550">{order.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Low Stock Warnings Panel */}
          <div className="bg-white border border-gray-200 p-6 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-4">
                <h2 className="font-heading font-bold text-xs uppercase tracking-wider text-brand-black flex items-center space-x-1.5">
                  <ShieldAlert className="h-4.5 w-4.5 text-brand-red" />
                  <span>Low Stock Logs</span>
                </h2>
                <span className="text-[10px] font-body bg-red-100 text-brand-red px-2 py-0.5 font-semibold">
                  {lowStockProducts.length} Items Alert
                </span>
              </div>

              <div className="space-y-4">
                {lowStockProducts.map((p) => (
                  <div key={p.id} className="flex items-center space-x-3 text-xs border-b border-gray-50 pb-3 last:border-b-0 last:pb-0">
                    <div className="w-10 h-10 border border-gray-200 p-1 flex items-center justify-center bg-white shrink-0">
                      <img src={p.image} alt={p.name} className="max-h-full max-w-full" />
                    </div>
                    <div className="flex-1 truncate">
                      <span className="font-heading font-semibold block text-brand-black truncate text-[11px]">
                        {p.name}
                      </span>
                      <span className="text-[10px] text-gray-500 font-body block">
                        Finish: {p.finish} · Stock: <strong className="text-brand-red">{p.stock} units</strong>
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-gray-150 mt-6">
              <span className="text-[10px] text-zinc-400 block font-body">
                Ensure inventory counts are reordered through metallurgical suppliers within 48h.
              </span>
            </div>
          </div>

        </div>

      </main>
    </div>
  );
};
