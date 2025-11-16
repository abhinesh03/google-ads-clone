'use client'
import { useState } from 'react';
import { Menu, X, User } from 'lucide-react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navigation Bar */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-[1440px] mx-auto px-6">
          <div className="flex items-center justify-between h-14">
            {/* Google Logo and Top Nav */}
            <div className="flex items-center space-x-12">
              <div className="flex items-center">
                <svg className="w-7 h-7" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
              </div>
              <nav className="hidden lg:flex items-center space-x-8 text-sm text-gray-700">
                <a href="#" className="hover:text-gray-900">Where to start?</a>
                <a href="#" className="hover:text-gray-900">Solutions</a>
                <a href="#" className="hover:text-gray-900">Learning & insights</a>
                <a href="#" className="hover:text-gray-900">Get support</a>
              </nav>
            </div>

            {/* Right Side - User Icon */}
            <div className="flex items-center">
              <button className="p-2 rounded-full bg-blue-100 hover:bg-blue-200 transition-colors">
                <User className="w-5 h-5 text-blue-600" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Google Ads Sub-Navigation */}
      <div className="bg-white shadow-sm">
        <div className="max-w-[1440px] mx-auto px-6">
          <div className="flex items-center justify-between h-16">
            {/* Google Ads Brand and Nav */}
            <div className="flex items-center space-x-12">
              <div className="text-xl font-medium text-gray-900">
                Google Ads
              </div>
              <nav className="hidden lg:flex items-center space-x-8 text-sm text-gray-700">
                <a href="#goals" className="hover:text-gray-900">Goals</a>
                <a href="#how-it-works" className="hover:text-gray-900">How it works</a>
                <a href="#cost" className="hover:text-gray-900">Cost</a>
                <a href="#articles" className="hover:text-gray-900">Articles & case studies</a>
                <a href="#support" className="hover:text-gray-900">Expert support</a>
              </nav>
            </div>

            {/* Right Side Actions */}
            <div className="flex items-center space-x-6">
              <button className="hidden lg:block text-sm text-blue-600 hover:text-blue-700 font-medium">
                Schedule a meeting
              </button>
              <button className="hidden lg:block text-sm text-blue-600 hover:text-blue-700 font-medium">
                Sign in
              </button>
              <button className="hidden lg:block px-6 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 transition-colors shadow-sm">
                Start now
              </button>
              
              {/* Mobile Menu Button */}
              <button 
                className="lg:hidden p-2"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white border-b border-gray-200 shadow-lg">
          <div className="px-6 py-4 space-y-1">
            <div className="pb-3 mb-3 border-b border-gray-100">
              <p className="text-xs font-semibold text-gray-500 uppercase mb-2">Main Menu</p>
              <a href="#" className="block text-gray-700 hover:text-gray-900 py-2.5 text-sm">Where to start?</a>
              <a href="#" className="block text-gray-700 hover:text-gray-900 py-2.5 text-sm">Solutions</a>
              <a href="#" className="block text-gray-700 hover:text-gray-900 py-2.5 text-sm">Learning & insights</a>
              <a href="#" className="block text-gray-700 hover:text-gray-900 py-2.5 text-sm">Get support</a>
            </div>
            <div className="pb-3 mb-3 border-b border-gray-100">
              <p className="text-xs font-semibold text-gray-500 uppercase mb-2">Google Ads</p>
              <a href="#goals" className="block text-gray-700 hover:text-gray-900 py-2.5 text-sm">Goals</a>
              <a href="#how-it-works" className="block text-gray-700 hover:text-gray-900 py-2.5 text-sm">How it works</a>
              <a href="#cost" className="block text-gray-700 hover:text-gray-900 py-2.5 text-sm">Cost</a>
              <a href="#articles" className="block text-gray-700 hover:text-gray-900 py-2.5 text-sm">Articles & case studies</a>
              <a href="#support" className="block text-gray-700 hover:text-gray-900 py-2.5 text-sm">Expert support</a>
            </div>
            <div className="pt-3 space-y-3">
              <button className="w-full text-left text-blue-600 hover:text-blue-700 font-medium py-2.5 text-sm">
                Schedule a meeting
              </button>
              <button className="w-full text-left text-blue-600 hover:text-blue-700 font-medium py-2.5 text-sm">
                Sign in
              </button>
              <button className="w-full px-6 py-2.5 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 transition-colors shadow-sm">
                Start now
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Demo Content Area */}
      <div className="max-w-[1440px] mx-auto px-6 py-16">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Grow your business with Google Ads
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Get your business in front of customers when they're searching for what you offer.
          </p>
        </div>
      </div>
    </div>
  );
}
