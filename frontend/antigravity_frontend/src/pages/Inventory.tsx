import React from 'react';
import { Search, Plus } from 'lucide-react';
import { useAuthStore } from '../store/useAuthStore';

const mockInventory = [
  { id: 1, name: 'Wireless Headphones', sku: 'WH-001', qty: 250, warehouse: 'NY-Main', price: '$89.99' },
  { id: 2, name: 'Mechanical Keyboard', sku: 'MK-104', qty: 15, warehouse: 'CA-West', price: '$129.50' },
  { id: 3, name: 'Gaming Mouse', sku: 'GM-X', qty: 0, warehouse: 'NY-Main', price: '$59.99' },
  { id: 4, name: 'Ultra-Wide Monitor', sku: 'UWM-34', qty: 45, warehouse: 'TX-South', price: '$499.00' },
  { id: 5, name: 'USB-C Hub', sku: 'HB-002', qty: 120, warehouse: 'CA-West', price: '$45.00' },
];

export const Inventory = () => {
  const role = useAuthStore(state => state.user?.role);
  const canEdit = role === 'Admin' || role === 'Manager';

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-white">Inventory Management</h1>
        {canEdit && (
          <button className="bg-brand-500 hover:bg-brand-600 text-white px-4 py-2 rounded-xl flex items-center transition-all shadow-[0_0_15px_rgba(34,197,94,0.3)] hover:shadow-[0_0_20px_rgba(34,197,94,0.5)]">
            <Plus className="w-5 h-5 mr-2" />
            Add Item
          </button>
        )}
      </div>

      <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden shadow-lg">
        <div className="p-4 border-b border-gray-800 flex items-center gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <input 
              type="text" 
              placeholder="Search products, SKUs..."
              className="w-full bg-gray-950 border border-gray-800 text-white rounded-xl py-2 pl-10 pr-4 focus:ring-2 focus:ring-brand-500/50 outline-none transition-all"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-400">
            <thead className="bg-gray-950/50 text-xs uppercase border-b border-gray-800 text-gray-400">
              <tr>
                <th className="px-6 py-4 font-semibold">Product Name</th>
                <th className="px-6 py-4 font-semibold">SKU</th>
                <th className="px-6 py-4 font-semibold">Quantity</th>
                <th className="px-6 py-4 font-semibold">Warehouse</th>
                <th className="px-6 py-4 font-semibold">Price</th>
                {canEdit && <th className="px-6 py-4 font-semibold text-right">Actions</th>}
              </tr>
            </thead>
            <tbody>
              {mockInventory.map(item => (
                <tr key={item.id} className="border-b border-gray-800 hover:bg-gray-800/40 transition-colors">
                  <td className="px-6 py-4 font-medium text-white">{item.name}</td>
                  <td className="px-6 py-4">{item.sku}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                      item.qty > 20 ? 'bg-brand-500/20 text-brand-400' :
                      item.qty > 0 ? 'bg-yellow-500/20 text-yellow-500' :
                      'bg-red-500/20 text-red-500'
                    }`}>
                      {item.qty} in stock
                    </span>
                  </td>
                  <td className="px-6 py-4">{item.warehouse}</td>
                  <td className="px-6 py-4 text-white">{item.price}</td>
                  {canEdit && (
                    <td className="px-6 py-4 text-right space-x-3">
                      <button className="text-brand-400 hover:underline transition-all">Edit</button>
                      <button className="text-red-400 hover:underline transition-all">Delete</button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
