import React, { useState } from 'react';
import Header from './components/Header';
import DashboardStats from './components/DashboardStats';
import ContentCreator from './components/ContentCreator';
import CommunityFeed from './components/CommunityFeed';
import AnalyticsDashboard from './components/AnalyticsDashboard';
import CrisisCenter from './components/CrisisCenter';
import { LayoutDashboard, PenTool, Users, BarChart3, Shield, Calendar } from 'lucide-react';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'content', label: 'Content Creator', icon: PenTool },
    { id: 'community', label: 'Community', icon: Users },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'crisis', label: 'Crisis Center', icon: Shield },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <div className="space-y-8">
            <DashboardStats />
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
              <ContentCreator />
              <CommunityFeed />
            </div>
          </div>
        );
      case 'content':
        return (
          <div className="max-w-4xl">
            <ContentCreator />
          </div>
        );
      case 'community':
        return (
          <div className="max-w-4xl">
            <CommunityFeed />
          </div>
        );
      case 'analytics':
        return (
          <div className="max-w-6xl">
            <AnalyticsDashboard />
          </div>
        );
      case 'crisis':
        return (
          <div className="max-w-6xl">
            <CrisisCenter />
          </div>
        );
      default:
        return <DashboardStats />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Navigation Tabs */}
        <div className="mb-8">
          <div className="flex space-x-1 bg-white p-1 rounded-xl shadow-sm overflow-x-auto">
            {tabs.map((tab) => {
              const IconComponent = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 px-4 py-3 rounded-lg transition-all whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-md'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                  }`}
                >
                  <IconComponent className="h-4 w-4" />
                  <span className="font-medium">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Content */}
        <div className="transition-all duration-300 ease-in-out">
          {renderContent()}
        </div>

        {/* Footer Quote */}
        <div className="mt-16 text-center">
          <div className="inline-block p-6 bg-gradient-to-r from-purple-600 via-pink-500 to-orange-400 rounded-xl text-white shadow-lg">
            <p className="text-lg font-medium mb-2">
              "Darling, we're creating a space where EVERY king - cis, trans, and beautifully diverse - finds love that celebrates their whole truth. Real chemistry, real passion, real acceptance 🏳️‍⚧️🔥"
            </p>
            <p className="text-purple-100 text-sm">
              - Valentina Fierce 💅👑
            </p>
            <div className="mt-4">
              <button className="bg-white text-purple-600 px-6 py-2 rounded-full font-semibold hover:bg-purple-50 transition-colors">
                Download Verse App
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;