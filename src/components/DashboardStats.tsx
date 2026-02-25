import React from 'react';
import { TrendingUp, Users, Heart, MessageCircle } from 'lucide-react';

const stats = [
  {
    title: 'Community Growth',
    value: '12.4K',
    change: '+8.2%',
    icon: Users,
    color: 'from-purple-500 to-pink-500',
  },
  {
    title: 'Engagement Rate',
    value: '11.7%',
    change: '+2.1%',
    icon: Heart,
    color: 'from-pink-500 to-orange-400',
  },
  {
    title: 'Daily Interactions',
    value: '847',
    change: '+15.3%',
    icon: MessageCircle,
    color: 'from-orange-400 to-yellow-400',
  },
  {
    title: 'Content Performance',
    value: '94%',
    change: '+5.7%',
    icon: TrendingUp,
    color: 'from-green-400 to-blue-500',
  },
];

export default function DashboardStats() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {stats.map((stat, index) => (
        <div key={index} className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">{stat.title}</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">{stat.value}</p>
              <p className="text-green-600 text-sm mt-1 flex items-center">
                <TrendingUp className="h-4 w-4 mr-1" />
                {stat.change}
              </p>
            </div>
            <div className={`p-3 rounded-lg bg-gradient-to-r ${stat.color}`}>
              <stat.icon className="h-6 w-6 text-white" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}