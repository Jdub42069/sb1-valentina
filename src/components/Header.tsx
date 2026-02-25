import React from 'react';
import { Crown, Sparkles } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-gradient-to-r from-purple-600 via-pink-500 to-orange-400 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <Crown className="h-8 w-8 text-yellow-300" />
              <Sparkles className="h-4 w-4 text-white absolute -top-1 -right-1 animate-pulse" />
            </div>
            <div>
              <h1 className="text-xl font-bold">Valentina Fierce</h1>
              <p className="text-sm text-purple-100">Verse Dating App AI Agent 💅✨</p>
            </div>
          </div>
          <nav className="hidden md:flex space-x-8">
            <a href="#dashboard" className="hover:text-yellow-300 transition-colors">Dashboard</a>
            <a href="#content" className="hover:text-yellow-300 transition-colors">Content</a>
            <a href="#community" className="hover:text-yellow-300 transition-colors">Community</a>
            <a href="#analytics" className="hover:text-yellow-300 transition-colors">Analytics</a>
          </nav>
        </div>
      </div>
    </header>
  );
}