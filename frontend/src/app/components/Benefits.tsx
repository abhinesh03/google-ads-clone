'use client';

import { CheckCircle } from 'lucide-react';

const benefits = [
  'AI-powered campaign optimization',
  'Reach customers across Google Search, YouTube, and more',
  'Track conversions and measure ROI',
  'Flexible budget control',
  'Expert support and guidance',
  'Easy-to-use campaign management tools',
  'Access to detailed analytics and insights',
  'Mobile-optimized ad formats',
];

export default function Benefits() {
  return (
    <section id="benefits" className="section-padding bg-gradient-to-br from-blue-600 to-purple-700 text-white">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Why businesses choose Google Ads
            </h2>
            <p className="text-lg text-blue-100 mb-8">
              Join millions of businesses that trust Google Ads to grow their online presence
              and reach new customers every day.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <CheckCircle className="h-6 w-6 text-green-400 flex-shrink-0 mt-0.5" />
                  <span className="text-blue-100">{benefit}</span>
                </div>
              ))}
            </div>
            <button className="mt-8 bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition-colors duration-200">
              Start Your Campaign Today
            </button>
          </div>

          {/* Right Content - Stats */}
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 transition-colors duration-200">
              <p className="text-4xl font-bold mb-2">200%</p>
              <p className="text-blue-100">Average ROI Increase</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 transition-colors duration-200">
              <p className="text-4xl font-bold mb-2">5M+</p>
              <p className="text-blue-100">Active Advertisers</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 transition-colors duration-200">
              <p className="text-4xl font-bold mb-2">90%</p>
              <p className="text-blue-100">Customer Satisfaction</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 transition-colors duration-200">
              <p className="text-4xl font-bold mb-2">24/7</p>
              <p className="text-blue-100">Expert Support</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}