import React, { useState } from 'react';
import { AdminSidebar } from '../../components/layout/AdminSidebar';
import { products as initialProducts } from '../../data/products';
import { formatCurrency } from '../../utils/formatters';
import { Button } from '../../components/common/Button';
import { Input } from '../../components/common/Input';
import { Plus, Trash2, Edit2, Check, X, ShieldAlert } from 'lucide-react';

export const ProductManager = () => {
  const [productsList, setProductsList] = useState(initialProducts);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  // Edit fields
  const [editPrice, setEditPrice] = useState('');
  const [editStock, setEditStock] = useState('');

  // Add fields
  const [newName, setNewName] = useState('');
  const [newPrice, setNewPrice] = useState('');
  const [newStock, setNewStock] = useState('');
  const [newFinish, setNewFinish] = useState('Gold/Brass');
  const [newCategory, setNewCategory] = useState('door-handles');

  const handleDelete = (id) => {
    if (confirm("Are you sure you want to delete this hardware item from public catalog listing?")) {
      setProductsList((prev) => prev.filter((p) => p.id !== id));
    }
  };

  const handleStartEdit = (prod) => {
    setEditingId(prod.id);
    setEditPrice(prod.price.toString());
    setEditStock(prod.stock.toString());
  };

  const handleSaveEdit = (id) => {
    const priceVal = parseFloat(editPrice);
    const stockVal = parseInt(editStock);

    if (isNaN(priceVal) || isNaN(stockVal)) {
      alert("Please specify valid numerical values for Price and Stock.");
      return;
    }

    setProductsList((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, price: priceVal, stock: stockVal } : p
      )
    );
    setEditingId(null);
  };

  const handleAddProduct = (e) => {
    e.preventDefault();
    const priceVal = parseFloat(newPrice);
    const stockVal = parseInt(newStock);

    if (!newName.trim() || isNaN(priceVal) || isNaN(stockVal)) {
      alert("Please check all fields. Name, Price and Stock are required.");
      return;
    }

    const newProductItem = {
      id: `prod-${Date.now()}`,
      name: newName,
      price: priceVal,
      stock: stockVal,
      finish: newFinish,
      category: newCategory,
      rating: 5.0,
      description: "Custom architect-specified hardware layout catalog component.",
      specs: {
        material: "Solid Alloy",
        finishType: newFinish,
        warranty: "5 Years",
      },
      image: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200' width='200' height='200'><rect width='200' height='200' fill='%23FFFFFF'/><circle cx='100' cy='100' r='40' fill='%23B71C1C' opacity='0.1'/><path d='M80,100 L120,100' stroke='%23B71C1C' stroke-width='10' stroke-linecap='round'/></svg>",
    };

    setProductsList((prev) => [newProductItem, ...prev]);
    setShowAddForm(false);
    
    // Clear inputs
    setNewName('');
    setNewPrice('');
    setNewStock('');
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
              Inventory Manager
            </h1>
            <p className="font-body text-xs text-gray-500">
              Audit catalog pricing, adjust metallurgical stock logs, or register new product lines.
            </p>
          </div>
          <Button
            variant="primary"
            onClick={() => setShowAddForm(true)}
            className="mt-4 sm:mt-0 flex items-center space-x-2"
          >
            <Plus className="h-4 w-4" />
            <span>Add New Item</span>
          </Button>
        </div>

        {/* Modal-style Add Form Panel overlay */}
        {showAddForm && (
          <div className="bg-white border border-gray-200 p-6 mb-8 shadow-md">
            <div className="flex justify-between items-center border-b border-gray-100 pb-4 mb-4">
              <h2 className="font-heading font-bold text-xs uppercase tracking-wider text-brand-black">
                Register New Catalog Product
              </h2>
              <button onClick={() => setShowAddForm(false)} className="text-gray-400 hover:text-brand-red">
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleAddProduct} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <Input
                label="Product Name"
                id="newName"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="e.g. Traditional Brass Lock"
                required
              />
              <Input
                label="Unit Price ($ USD)"
                id="newPrice"
                type="number"
                step="0.01"
                value={newPrice}
                onChange={(e) => setNewPrice(e.target.value)}
                placeholder="e.g. 115.00"
                required
              />
              <Input
                label="Initial Stock Quantity"
                id="newStock"
                type="number"
                value={newStock}
                onChange={(e) => setNewStock(e.target.value)}
                placeholder="e.g. 25"
                required
              />

              <div className="mb-4">
                <label className="block text-xs font-heading font-semibold text-brand-black uppercase tracking-wider mb-1.5">
                  Finish Treatment
                </label>
                <select
                  value={newFinish}
                  onChange={(e) => setNewFinish(e.target.value)}
                  className="w-full px-3 py-3 bg-surface-white border border-gray-300 font-body text-xs text-brand-black focus:outline-none focus:border-brand-gold focus:ring-1"
                >
                  <option value="Gold/Brass">Gold/Brass</option>
                  <option value="Silver/Chrome">Silver/Chrome</option>
                  <option value="Black Matte">Black Matte</option>
                </select>
              </div>

              <div className="mb-4">
                <label className="block text-xs font-heading font-semibold text-brand-black uppercase tracking-wider mb-1.5">
                  Category Department
                </label>
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  className="w-full px-3 py-3 bg-surface-white border border-gray-300 font-body text-xs text-brand-black focus:outline-none focus:border-brand-gold focus:ring-1"
                >
                  <option value="door-handles">Door Handles</option>
                  <option value="security-locks">Security Locks</option>
                  <option value="cabinet-hardware">Cabinet Hardware</option>
                  <option value="smart-locks">Smart Locks</option>
                </select>
              </div>

              <div className="col-span-1 sm:col-span-2 lg:col-span-3 flex justify-end space-x-3 pt-4 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="px-5 py-2.5 bg-white border border-gray-300 text-xs font-heading font-semibold uppercase text-gray-500 hover:bg-gray-50"
                >
                  Cancel
                </button>
                <Button type="submit" variant="accent">
                  Register Item
                </Button>
              </div>
            </form>
          </div>
        )}

        {/* Product Table List */}
        <div className="bg-white border border-gray-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-body border-collapse">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-550 text-zinc-400 font-heading font-bold uppercase tracking-wider">
                  <th className="p-4 font-semibold">Image</th>
                  <th className="p-4 font-semibold">Item Details</th>
                  <th className="p-4 font-semibold">Finish</th>
                  <th className="p-4 font-semibold">Price</th>
                  <th className="p-4 font-semibold">Stock</th>
                  <th className="p-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {productsList.map((prod) => (
                  <tr key={prod.id} className="border-b border-gray-100 last:border-b-0 hover:bg-zinc-50">
                    
                    {/* Column 1: Image */}
                    <td className="p-4">
                      <div className="w-12 h-12 border border-gray-200 p-1 bg-white flex items-center justify-center">
                        <img src={prod.image} alt={prod.name} className="max-h-full max-w-full object-contain" />
                      </div>
                    </td>

                    {/* Column 2: Name/Details */}
                    <td className="p-4">
                      <span className="font-heading font-bold text-brand-black block uppercase text-[11px] mb-1">
                        {prod.name}
                      </span>
                      <span className="text-[10px] text-zinc-400 font-heading uppercase font-semibold">
                        {prod.category.replace('-', ' ')} · Ref: {prod.id}
                      </span>
                    </td>

                    {/* Column 3: Finish */}
                    <td className="p-4">
                      <span className="font-heading font-semibold text-gray-600">
                        {prod.finish}
                      </span>
                    </td>

                    {/* Column 4: Price */}
                    <td className="p-4">
                      {editingId === prod.id ? (
                        <input
                          type="number"
                          step="0.01"
                          value={editPrice}
                          onChange={(e) => setEditPrice(e.target.value)}
                          className="w-20 px-2 py-1 border border-gray-300 text-xs font-body focus:outline-none"
                        />
                      ) : (
                        <span className="font-heading font-bold text-brand-black">
                          {formatCurrency(prod.price)}
                        </span>
                      )}
                    </td>

                    {/* Column 5: Stock */}
                    <td className="p-4">
                      {editingId === prod.id ? (
                        <input
                          type="number"
                          value={editStock}
                          onChange={(e) => setEditStock(e.target.value)}
                          className="w-16 px-2 py-1 border border-gray-300 text-xs font-body focus:outline-none"
                        />
                      ) : (
                        <span className={`font-heading font-semibold ${prod.stock <= 10 ? 'text-brand-red font-bold' : 'text-gray-600'}`}>
                          {prod.stock} units
                        </span>
                      )}
                    </td>

                    {/* Column 6: Actions */}
                    <td className="p-4 text-right">
                      {editingId === prod.id ? (
                        <div className="flex items-center justify-end space-x-1.5">
                          <button
                            onClick={() => handleSaveEdit(prod.id)}
                            className="p-1.5 bg-green-50 text-green-700 hover:bg-green-150 rounded"
                            title="Save changes"
                          >
                            <Check className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => setEditingId(null)}
                            className="p-1.5 bg-red-50 text-brand-red hover:bg-red-150 rounded"
                            title="Cancel edit"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center justify-end space-x-1.5">
                          <button
                            onClick={() => handleStartEdit(prod)}
                            className="p-1.5 text-gray-400 hover:text-brand-gold hover:bg-zinc-100 rounded"
                            title="Edit Stock/Price"
                          >
                            <Edit2 className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(prod.id)}
                            className="p-1.5 text-gray-400 hover:text-brand-red hover:bg-zinc-100 rounded"
                            title="Delete Item"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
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
