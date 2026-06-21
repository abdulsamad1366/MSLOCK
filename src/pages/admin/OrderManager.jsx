import React, { useState } from 'react';
import { AdminSidebar } from '../../components/layout/AdminSidebar';
import { formatCurrency } from '../../utils/formatters';
import { Truck, CheckSquare, XCircle, ArrowUpRight } from 'lucide-react';

export const OrderManager = () => {
  const [orders, setOrders] = useState([
    {
      id: 'ORD-8821',
      client: 'Alpha Architects Ltd',
      items: '5x Royal Brass Lever Handle, 10x Regent Gold Mortise Lock Handle',
      total: 2450.00,
      status: 'Processing',
      date: 'Jun 21, 2026',
    },
    {
      id: 'ORD-8820',
      client: 'Express Locksmiths Service',
      items: '4x Sentinel Stainless Deadbolt Lock, 1x Titanium Shackle Padlock',
      total: 375.00,
      status: 'Shipped',
      date: 'Jun 20, 2026',
    },
    {
      id: 'ORD-8819',
      client: 'Bashir Residential Developments',
      items: '1x Aegis Biometric Smart Deadbolt',
      total: 299.00,
      status: 'Completed',
      date: 'Jun 19, 2026',
    },
    {
      id: 'ORD-8818',
      client: 'Metro Hardware Distributors',
      items: '20x Apex Slim Black Cabinet Pull, 10x Neo-Matte Black Square Lever',
      total: 1520.00,
      status: 'Cancelled',
      date: 'Jun 15, 2026',
    },
  ]);

  const updateStatus = (id, nextStatus) => {
    setOrders((prev) =>
      prev.map((ord) => (ord.id === id ? { ...ord, status: nextStatus } : ord))
    );
  };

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
              Trade Order Logistics
            </h1>
            <p className="font-body text-xs text-gray-500">
              Manage contractor invoices, track bulk shipping labels, and verify purchase completions.
            </p>
          </div>
        </div>

        {/* Orders Table */}
        <div className="bg-white border border-gray-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-body border-collapse">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50 text-zinc-400 font-heading font-bold uppercase tracking-wider">
                  <th className="p-4 font-semibold">Order Ref</th>
                  <th className="p-4 font-semibold">Client Company</th>
                  <th className="p-4 font-semibold">Specified Items</th>
                  <th className="p-4 font-semibold">Total Price</th>
                  <th className="p-4 font-semibold">Status</th>
                  <th className="p-4 font-semibold">Date</th>
                  <th className="p-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((ord) => (
                  <tr key={ord.id} className="border-b border-gray-100 last:border-b-0 hover:bg-zinc-50">
                    
                    {/* Order ID */}
                    <td className="p-4 font-heading font-bold text-brand-black">
                      {ord.id}
                    </td>

                    {/* Client */}
                    <td className="p-4 font-semibold">
                      {ord.client}
                    </td>

                    {/* Items */}
                    <td className="p-4 text-gray-600 max-w-xs truncate" title={ord.items}>
                      {ord.items}
                    </td>

                    {/* Total Price */}
                    <td className="p-4 font-heading font-semibold text-brand-black">
                      {formatCurrency(ord.total)}
                    </td>

                    {/* Status Badge */}
                    <td className="p-4">
                      <span className={`px-2.5 py-0.5 font-heading text-[9px] font-bold uppercase tracking-wider ${
                        ord.status === 'Completed' ? 'bg-green-100 text-green-700 border border-green-200' :
                        ord.status === 'Shipped' ? 'bg-blue-100 text-blue-700 border border-blue-200' :
                        ord.status === 'Cancelled' ? 'bg-red-100 text-brand-red border border-red-200' :
                        'bg-yellow-100 text-yellow-750 border border-yellow-200'
                      }`}>
                        {ord.status}
                      </span>
                    </td>

                    {/* Date */}
                    <td className="p-4 text-zinc-550">
                      {ord.date}
                    </td>

                    {/* Action buttons */}
                    <td className="p-4 text-right">
                      {ord.status === 'Processing' && (
                        <div className="flex items-center justify-end space-x-1">
                          <button
                            onClick={() => updateStatus(ord.id, 'Shipped')}
                            className="p-1.5 bg-blue-50 text-blue-750 hover:bg-blue-100 rounded flex items-center space-x-1"
                            title="Ship Order"
                          >
                            <Truck className="h-3.5 w-3.5" />
                            <span className="text-[9px] font-heading font-semibold uppercase">Ship</span>
                          </button>
                          <button
                            onClick={() => updateStatus(ord.id, 'Cancelled')}
                            className="p-1.5 bg-red-50 text-brand-red hover:bg-red-100 rounded flex items-center space-x-1"
                            title="Cancel Order"
                          >
                            <XCircle className="h-3.5 w-3.5" />
                            <span className="text-[9px] font-heading font-semibold uppercase">Cancel</span>
                          </button>
                        </div>
                      )}

                      {ord.status === 'Shipped' && (
                        <div className="flex items-center justify-end space-x-1">
                          <button
                            onClick={() => updateStatus(ord.id, 'Completed')}
                            className="p-1.5 bg-green-55 text-green-750 hover:bg-green-100 rounded flex items-center space-x-1"
                            title="Mark Completed"
                          >
                            <CheckSquare className="h-3.5 w-3.5" />
                            <span className="text-[9px] font-heading font-semibold uppercase">Complete</span>
                          </button>
                        </div>
                      )}

                      {(ord.status === 'Completed' || ord.status === 'Cancelled') && (
                        <span className="text-[10px] font-heading font-semibold text-zinc-400 uppercase tracking-wider">
                          Finalized
                        </span>
                      )}
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </main>
    </div>
  );
};
