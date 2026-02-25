import React from 'react';
import { Heart, MessageCircle, Share, Crown, Sparkles } from 'lucide-react';

const feedItems = [
  {
    id: 1,
    user: '@alexthekingdom',
    content: 'Just celebrated my 6-month anniversary with my boyfriend I met on Verse! Started with incredible chemistry, now we have both passion AND love 🔥❤️ This app gets what gay men actually want 🏳️‍🌈',
    likes: 247,
    comments: 18,
    timeAgo: '2h',
    featured: true,
  },
  {
    id: 2,
    user: '@fierceandproud',
    content: 'As a trans man, finding apps that actually GET me was impossible until Verse! 🏳️‍⚧️ Valentina\'s confidence tips helped me own my story and now I\'m dating someone who loves ALL of me - my journey, my body, my fire 🔥💫',
    likes: 156,
    comments: 12,
    timeAgo: '4h',
    featured: false,
  },
  {
    id: 3,
    user: '@rainbowwarrior',
    content: 'Reminder: Your trans identity is BEAUTIFUL and deserves celebration! 🏳️‍⚧️ Don\'t settle for anyone who doesn\'t worship the ground you walk on, hunty. Verse connects you with people who see your magic ✨💅 #TransIsBeautiful #VerseApp #KnowYourWorth',
    likes: 189,
    comments: 23,
    timeAgo: '6h',
    featured: true,
  },
];

export default function CommunityFeed() {
  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-gradient-to-r from-pink-500 to-orange-400 rounded-lg">
            <Heart className="h-5 w-5 text-white" />
          </div>
          <h3 className="text-xl font-bold text-gray-900">Community Highlights</h3>
        </div>
        <button className="text-purple-600 hover:text-purple-700 text-sm font-medium">View All</button>
      </div>

      <div className="space-y-4">
        {feedItems.map((item) => (
          <div
            key={item.id}
            className={`p-4 rounded-lg border transition-all hover:shadow-md ${
              item.featured ? 'border-purple-200 bg-gradient-to-r from-purple-50 to-pink-50' : 'border-gray-200'
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-bold">{item.user[1].toUpperCase()}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="font-medium text-gray-900">{item.user}</span>
                  {item.featured && <Crown className="h-4 w-4 text-yellow-500" />}
                </div>
              </div>
              <span className="text-gray-500 text-sm">{item.timeAgo}</span>
            </div>

            <p className="text-gray-700 mb-3 leading-relaxed">{item.content}</p>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-6">
                <button className="flex items-center space-x-2 text-gray-500 hover:text-red-500 transition-colors">
                  <Heart className="h-4 w-4" />
                  <span className="text-sm">{item.likes}</span>
                </button>
                <button className="flex items-center space-x-2 text-gray-500 hover:text-blue-500 transition-colors">
                  <MessageCircle className="h-4 w-4" />
                  <span className="text-sm">{item.comments}</span>
                </button>
                <button className="text-gray-500 hover:text-green-500 transition-colors">
                  <Share className="h-4 w-4" />
                </button>
              </div>
              {item.featured && (
                <div className="flex items-center space-x-1 text-purple-600">
                  <Sparkles className="h-4 w-4" />
                  <span className="text-xs font-medium">Featured</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}