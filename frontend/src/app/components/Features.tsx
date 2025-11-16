'use client';

import { Target, TrendingUp, Shield, Zap } from 'lucide-react';

const features = [
  {
    icon: Target,
    title: 'Reach customers wherever they are',
    description: 'Show up at the right time and place across the vast Google Ads ecosystem. Let Google\'s AI find your best performing ad formats.',
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
  },
  {
    icon: TrendingUp,
    title: 'Track, learn, and optimize for ROI',
    description: 'Track conversions to get unmatched audience insights. Google\'s budget-optimizing automation helps you capture new opportunities.',
    color: 'text-green-600',
    bgColor: 'bg-green-50',
  },
  {
    icon: Shield,
    title: 'Stay in full control of your budget',
    description: 'Get recommendations, decide your monthly budget, and adjust at any time. Google technology helps you measure results.',
    color: 'text-purple-600',
    bgColor: 'bg-purple-50',
  },
  {
    icon: Zap,
    title: 'Powered by Google\'s AI',
    description: 'Leverage cutting-edge AI technology to optimize your campaigns automatically and reach customers with the highest intent.',
    color: 'text-orange-600',
    bgColor: 'bg-orange-50',
  },
];

export default function Features() {
  return (
    <section id="features" className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            The power of Google, for your business
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Everything you need to grow your business online with smart, AI-powered advertising
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="card hover:scale-105 transition-transform duration-300"
            >
              <div className={`${feature.bgColor} w-16 h-16 rounded-lg flex items-center justify-center mb-4`}>
                <feature.icon className={`h-8 w-8 ${feature.color}`} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}