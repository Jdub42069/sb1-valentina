import React from 'react';
import { BarChart3, TrendingUp, Eye, Users } from 'lucide-react';

export default function AnalyticsDashboard() {
  const platforms = [
    { name: 'Instagram', followers: '12.4K', engagement: '11.7%', reach: '28.3K', color: 'from-pink-500 to-purple-600' },
    { name: 'TikTok', followers: '8.9K', engagement: '15.2%', reach: '45.7K', color: 'from-red-500 to-pink-500' },
  ];

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg">
          <BarChart3 className="h-5 w-5 text-white" />
        </div>
        <h3 className="text-xl font-bold text-gray-900">Platform Analytics</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {platforms.map((platform, index) => (
          <div key={index} className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-semibold text-gray-900">{platform.name}</h4>
              <div className={`px-2 py-1 rounded-full bg-gradient-to-r ${platform.color} text-white text-xs font-medium`}>
                Active
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="text-center">
                <div className="flex items-center justify-center mb-1">
                  <Users className="h-4 w-4 text-gray-500 mr-1" />
                  <span className="text-xs text-gray-500">Followers</span>
                </div>
                <p className="font-bold text-gray-900">{platform.followers}</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center mb-1">
                  <TrendingUp className="h-4 w-4 text-gray-500 mr-1" />
                  <span className="text-xs text-gray-500">Engagement</span>
                </div>
                <p className="font-bold text-green-600">{platform.engagement}</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center mb-1">
                  <Eye className="h-4 w-4 text-gray-500 mr-1" />
                  <span className="text-xs text-gray-500">Reach</span>
                </div>
                <p className="font-bold text-gray-900">{platform.reach}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-200">
        <h4 className="font-semibold text-gray-900 mb-2">💅 Valentina's Weekly Insight</h4>
        <p className="text-gray-700 text-sm leading-relaxed">
          "Hunty, our 'Trans Kings Deserve Love Too' campaign is absolutely SLAYING! 🏳️‍⚧️ The community is responding with so much love and our inclusive messaging is bringing in beautiful souls who deserve authentic connections! 🔥 
          Keep celebrating ALL our kings - every identity, every journey, every fabulous story! ✨"
        </p>
      </div>
    </div>
  );
}