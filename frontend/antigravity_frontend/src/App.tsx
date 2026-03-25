import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ProtectedRoute } from './components/ProtectedRoute';
import { DashboardLayout } from './layouts/DashboardLayout';
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';
import { Inventory } from './pages/Inventory';

const Placeholder = ({ title }: { title: string }) => (
  <div className="flex items-center justify-center h-full text-gray-400">
    <h2 className="text-2xl font-bold">{title} Page (Coming Soon)</h2>
  </div>
);

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        
        <Route path="/" element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
          <Route index element={<Dashboard />} />
          <Route path="inventory" element={<Inventory />} />
          <Route path="suppliers" element={<ProtectedRoute allowedRoles={['Admin', 'Manager']}><Placeholder title="Suppliers" /></ProtectedRoute>} />
          <Route path="warehouses" element={<ProtectedRoute allowedRoles={['Admin', 'Manager']}><Placeholder title="Warehouses" /></ProtectedRoute>} />
          <Route path="tracking" element={<Placeholder title="Item Tracking" />} />
          <Route path="analytics" element={<ProtectedRoute allowedRoles={['Admin']}><Placeholder title="Analytics" /></ProtectedRoute>} />
          <Route path="admin" element={<ProtectedRoute allowedRoles={['Admin']}><Placeholder title="Admin Panel" /></ProtectedRoute>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
