'use client';

import { useQuery } from '@tanstack/react-query';
import { Chart as ChartJS, ArcElement, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { Bar, Pie } from 'react-chartjs-2';
import { MessageSquare, Clock, TrendingUp, Users } from 'lucide-react';

ChartJS.register(ArcElement, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export function AnalyticsDashboard() {
  const { data, isLoading } = useQuery({
    queryKey: ['analytics'],
    queryFn: async () => {
      const res = await fetch('/api/analytics?period=week');
      return res.json();
    },
  });
  
  if (isLoading) return <div className="p-6">Loading analytics...</div>;
  
  const channelData = {
    labels: data?.messagesByChannel?.map((m: any) => m.channel) || [],
    datasets: [
      {
        label: 'Messages by Channel',
        data: data?.messagesByChannel?.map((m: any) => m.count) || [],
        backgroundColor: ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6'],
      },
    ],
  };
  
  const statusData = {
    labels: data?.messagesByStatus?.map((m: any) => m.status) || [],
    datasets: [
      {
        data: data?.messagesByStatus?.map((m: any) => m.count) || [],
        backgroundColor: ['#10b981', '#3b82f6', '#6366f1', '#ef4444'],
      },
    ],
  };
  
  const totalMessages = data?.messagesByChannel?.reduce((acc: number, m: any) => acc + m.count, 0) || 0;
  
  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold">Analytics Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <MetricCard
          icon={<MessageSquare className="w-6 h-6" />}
          title="Total Messages"
          value={totalMessages}
          trend="+12%"
          color="blue"
        />
        <MetricCard
          icon={<Clock className="w-6 h-6" />}
          title="Avg Response Time"
          value={`${data?.avgResponseTime || 0}m`}
          trend="-5%"
          color="green"
        />
        <MetricCard
          icon={<TrendingUp className="w-6 h-6" />}
          title="Engagement Rate"
          value="87%"
          trend="+3%"
          color="purple"
        />
        <MetricCard
          icon={<Users className="w-6 h-6" />}
          title="Active Contacts"
          value={data?.topContacts?.length || 0}
          trend="+8%"
          color="orange"
        />
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">Messages by Channel</h2>
          <Bar data={channelData} options={{ responsive: true, maintainAspectRatio: true }} />
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">Message Status</h2>
          <Pie data={statusData} options={{ responsive: true, maintainAspectRatio: true }} />
        </div>
      </div>
      
      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-xl font-semibold mb-4">Top Contacts</h2>
        <div className="space-y-2">
          {data?.topContacts?.map((contact: any) => (
            <div key={contact.id} className="flex justify-between items-center p-3 hover:bg-gray-50 rounded">
              <span className="font-medium">{contact.name}</span>
              <span className="text-gray-500">{contact.messageCount} messages</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

interface MetricCardProps {
  icon: React.ReactNode;
  title: string;
  value: number | string;
  trend: string;
  color: 'blue' | 'green' | 'purple' | 'orange';
}

function MetricCard({ icon, title, value, trend, color }: MetricCardProps) {
  const colorClasses = {
    blue: 'text-blue-500',
    green: 'text-green-500',
    purple: 'text-purple-500',
    orange: 'text-orange-500',
  };
  
  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <div className="flex items-center justify-between">
        <div className={colorClasses[color]}>{icon}</div>
        <span className="text-green-500 text-sm font-medium">{trend}</span>
      </div>
      <h3 className="text-2xl font-bold mt-4">{value}</h3>
      <p className="text-gray-600 text-sm mt-1">{title}</p>
    </div>
  );
}
