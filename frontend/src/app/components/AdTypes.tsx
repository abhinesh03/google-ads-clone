'use client';

import { Search, Eye, ShoppingCart, Video, Smartphone, Maximize } from 'lucide-react';

const adTypes = [
  {
    icon: Maximize,
    title: 'Performance Max',
    description: 'Make the most of Google Ads with Performance Max. Powered by Google\'s AI, reach valuable customers most likely to buy from you.',
    gradient: 'from-blue-500 to-purple-600',
  },
  {
    icon: Search,
    title: 'Search Ads',
    description: 'Reach customers actively searching on Google to drive sales, leads, and traffic. Upgrade with Message Ads for WhatsApp conversations.',
    gradient: 'from-green-500 to-teal-600',
  },
  {
    icon: Eye,
    title: 'Display Ads',
    description: 'Build awareness and consideration with memorable, visually engaging ads that reach your audience when they\'re online.',
    gradient: 'from-pink-500 to-rose-600',
  },
  {
    icon: ShoppingCart,
    title: 'Shopping Ads',
    description: 'Show up when people are shopping with visually engaging product listings and let them know what you have in stock.',
    gradient: 'from-yellow-500 to-orange-600',
  },
  {
    icon: Video,
    title: 'Video Ads',
    description: 'Bring your brand to life with video. Boost awareness and reach potential customers while they\'re watching YouTube.',
    gradient: 'from-red-500 to-pink-600',
  },
  {
    icon: Smartphone,
    title: 'App Ads',
    description: 'Reach people who are interested in apps like yours to drive installations, or re-engage current users for in-app actions.',
    gradient: 'from-indigo-500 to-blue-600',
  },
];

export default function AdTypes() {
  return (
    <section id="ad-types" className="section-padding bg-gray-50">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Google Ads gives you many ways to be seen
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Choose from multiple ad formats to reach your customers across Google's ecosystem
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {adTypes.map((adType, index) => (
            <div
              key={index}
              className="group bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className={`h-48 bg-gradient-to-br ${adType.gradient} flex items-center justify-center`}>
                <adType.icon className="h-20 w-20 text-white" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {adType.title}
                </h3>
                <p className="text-gray-600 mb-4">
                  {adType.description}
                </p>
                <button className="text-blue-600 font-medium hover:text-blue-700 flex items-center space-x-2 group-hover:translate-x-2 transition-transform">
                  <span>Learn more</span>
                  <span>→</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}