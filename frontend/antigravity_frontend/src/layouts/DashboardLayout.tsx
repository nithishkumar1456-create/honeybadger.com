import React from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from '../components/Sidebar';
import { Chatbot } from '../components/Chatbot';

export const DashboardLayout = () => {
  return (
    <div className="flex bg-gray-950 min-h-screen">
      <Sidebar />
      <main className="flex-1 relative overflow-y-auto p-8">
        <Outlet />
        <Chatbot />
      </main>
    </div>
  );
};
