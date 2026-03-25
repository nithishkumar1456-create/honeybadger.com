import React from 'react';
import { useAuthStore } from '../store/useAuthStore';
import { Package, Truck, DollarSign, Activity } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Jan', stock: 4000, revenue: 2400 },
  { name: 'Feb', stock: 3000, revenue: 1398 },
  { name: 'Mar', stock: 2000, revenue: 9800 },
  { name: 'Apr', stock: 2780, revenue: 3908 },
  { name: 'May', stock: 1890, revenue: 4800 },
  { name: 'Jun', stock: 2390, revenue: 3800 },
  { name: 'Jul', stock: 3490, revenue: 4300 },
];

const StatCard = ({ icon: Icon, title, value, trend }: any) => (
  <div className="bg-gray-900 border border-gray-800 p-6 rounded-2xl shadow-lg hover:border-gray-700 transition-colors">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-gray-400 text-sm">{title}</p>
        <h4 className="text-2xl font-bold text-white mt-1">{value}</h4>
      </div>
      <div className={`p-3 rounded-xl ${trend > 0 ? 'bg-brand-500/20 text-brand-400' : 'bg-red-500/20 text-red-400'}`}>
        <Icon className="w-6 h-6" />
      </div>
    </div>
    <div className="mt-4 text-sm">
      <span className={trend > 0 ? "text-brand-400 font-medium" : "text-red-400 font-medium"}>
        {trend > 0 ? '+' : ''}{trend}%
      </span>
      <span className="text-gray-500 ml-2">vs last month</span>
    </div>
  </div>
);

export const Dashboard = () => {
  const user = useAuthStore((state) => state.user);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-white">Welcome back, {user?.name} 👋</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard icon={Package} title="Total Stock" value="12,405" trend={12.5} />
        <StatCard icon={Activity} title="Low Inventory" value="23" trend={-4.2} />
        <StatCard icon={DollarSign} title="Revenue" value="$45,231" trend={8.1} />
        <StatCard icon={Truck} title="In Transit" value="142" trend={2.4} />
      </div>

      <div className="bg-gray-900 border border-gray-800 p-6 rounded-2xl shadow-lg mt-8 h-96">
        <h3 className="text-lg font-semibold text-white mb-6">Inventory Overview</h3>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorStock" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#22c55e" stopOpacity={0.4}/>
                <stop offset="95%" stopColor="#22c55e" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" vertical={false} />
            <XAxis dataKey="name" stroke="#9ca3af" axisLine={false} tickLine={false} tickMargin={10} />
            <YAxis stroke="#9ca3af" axisLine={false} tickLine={false} tickMargin={10} />
            <Tooltip 
              contentStyle={{ backgroundColor: '#111827', borderColor: '#374151', color: '#fff', borderRadius: '0.75rem' }}
              itemStyle={{ color: '#22c55e' }}
            />
            <Area type="monotone" dataKey="stock" stroke="#22c55e" strokeWidth={3} fillOpacity={1} fill="url(#colorStock)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
