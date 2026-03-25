import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Package, Truck, Home, Activity, Settings, LogOut } from 'lucide-react';
import { useAuthStore } from '../store/useAuthStore';

export const Sidebar = () => {
  const { user, logout } = useAuthStore();
  const role = user?.role;

  const links = [
    { to: '/', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/inventory', label: 'Inventory', icon: Package },
    { to: '/suppliers', label: 'Suppliers', icon: Truck, roles: ['Admin', 'Manager'] },
    { to: '/warehouses', label: 'Warehouses', icon: Home, roles: ['Admin', 'Manager'] },
    { to: '/tracking', label: 'Item Tracking', icon: Activity },
    { to: '/analytics', label: 'Analytics', icon: Activity, roles: ['Admin'] },
    { to: '/admin', label: 'Admin Panel', icon: Settings, roles: ['Admin'] },
  ];

  return (
    <div className="w-64 bg-gray-900 h-screen text-gray-300 flex flex-col pt-6 border-r border-gray-800">
      <div className="px-6 mb-8">
        <h2 className="text-2xl font-bold bg-gradient-to-r from-brand-400 to-brand-600 bg-clip-text text-transparent flex items-center">
          <span className="text-brand-500 mr-2">HoneyBadger</span>
        </h2>
        <p className="text-sm mt-1 text-gray-500 capitalize">{role || 'Guest'} Portal</p>
      </div>

      <nav className="flex-1 px-4 space-y-2">
        {links.map((link) => {
          if (link.roles && role && !link.roles.includes(role)) return null;
          const Icon = link.icon;
          return (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `flex items-center px-4 py-3 rounded-xl transition-all duration-200 ${
                  isActive ? 'bg-brand-500/10 text-brand-500 font-medium' : 'hover:bg-gray-800 hover:text-white'
                }`
              }
            >
              <Icon className="w-5 h-5 mr-3" />
              {link.label}
            </NavLink>
          );
        })}
      </nav>

      <div className="p-4 border-t border-gray-800">
        <button
          onClick={logout}
          className="flex items-center w-full px-4 py-3 text-red-400 hover:bg-gray-800 rounded-xl transition-all duration-200"
        >
          <LogOut className="w-5 h-5 mr-3" />
          Logout
        </button>
      </div>
    </div>
  );
};
