'use client'
import { useState } from 'react';
import { Menu, X, User, Rocket, Download, Play, MessageSquare, Pause } from 'lucide-react';

export default function GoogleAdsPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isVideoPlaying, setIsVideoPlaying] = useState(true);

  return (
    <div className="min-h-screen bg-white">
      {/* Top Navigation Bar */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-[1440px] mx-auto px-6">
          <div className="flex items-center justify-between h-14">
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
            <div className="flex items-center space-x-12">
              <div className="text-xl font-medium text-gray-900">Google Ads</div>
              <nav className="hidden lg:flex items-center space-x-8 text-sm text-gray-700">
                <a href="#goals" className="hover:text-gray-900">Goals</a>
                <a href="#how-it-works" className="hover:text-gray-900">How it works</a>
                <a href="#cost" className="hover:text-gray-900">Cost</a>
                <a href="#articles" className="hover:text-gray-900">Articles & case studies</a>
                <a href="#support" className="hover:text-gray-900">Expert support</a>
              </nav>
            </div>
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
              <button className="lg:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Promo Banner */}
      <div className="bg-blue-50 border-b border-blue-100">
        <div className="max-w-[1440px] mx-auto px-6 py-3.5">
          <div className="flex items-center justify-center space-x-3 text-sm">
            <Rocket className="w-5 h-5 text-blue-600" />
            <span className="text-gray-700">
              <span className="font-semibold">New to Google Ads?</span> Choose an offer to earn up to ₹60,000 in ad credit and jumpstart your first campaign.
            </span>
            <a href="#" className="text-blue-600 font-medium hover:text-blue-700 flex items-center space-x-1">
              <span>Choose now</span>
              <Download className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div className="bg-white overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-6 py-16 lg:py-24">
          <div className="relative flex flex-col lg:flex-row items-center justify-between">
            {/* Left Content */}
            <div className="flex-1 lg:pr-12 mb-12 lg:mb-0 text-center lg:text-left">
              <h1 className="text-6xl lg:text-7xl xl:text-8xl font-bold leading-tight mb-8">
                <span className="block text-red-400" style={{ color: '#C85C5C' }}>Stand out</span>
                <span className="block text-gray-900">with Google Ads</span>
                <button 
                  className="inline-flex items-center justify-center w-10 h-10 bg-gray-700 rounded-full ml-2 hover:bg-gray-800 transition-colors"
                  onClick={() => setIsVideoPlaying(!isVideoPlaying)}
                >
                  {isVideoPlaying ? (
                    <Pause className="w-5 h-5 text-white fill-white" />
                  ) : (
                    <Play className="w-5 h-5 text-white fill-white ml-0.5" />
                  )}
                </button>
              </h1>
              
              <p className="text-lg text-gray-600 mb-10 max-w-xl mx-auto lg:mx-0">
                Whatever your business goal, drive better results with Performance Max.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-3 sm:space-y-0 sm:space-x-4">
                <button className="px-8 py-3.5 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 transition-colors shadow-sm">
                  Start now
                </button>
                <button className="px-8 py-3.5 bg-white text-blue-600 font-medium rounded-md border-2 border-gray-200 hover:border-blue-600 transition-colors flex items-center space-x-2">
                  <MessageSquare className="w-5 h-5" />
                  <span>Chat with Google Ads</span>
                </button>
              </div>
            </div>

            {/* Right Content - Video Card with Pink Circle */}
            <div className="flex-1 relative">
              {/* Large Pink Circle Background */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-pink-100 rounded-full -z-10" style={{ backgroundColor: '#FAE5E5' }}></div>
              
              {/* Video Card Container */}
              <div className="relative max-w-md mx-auto">
                {/* Main Video Card */}
                <div className="relative bg-white rounded-2xl shadow-2xl overflow-hidden transform rotate-2 hover:rotate-0 transition-transform duration-300">
                  {/* Video Content */}
                  <div className="relative aspect-video bg-gradient-to-br from-blue-50 to-gray-100">
                    {/* Mock Video Content */}
                    <div className="absolute inset-0 p-6">
                      <div className="bg-white rounded-lg shadow-md p-4 mb-3">
                        <div className="flex items-center space-x-3">
                          <div className="w-12 h-12 bg-blue-500 rounded"></div>
                          <div className="flex-1">
                            <div className="h-3 bg-gray-200 rounded w-3/4 mb-2"></div>
                            <div className="h-2 bg-gray-100 rounded w-1/2"></div>
                          </div>
                        </div>
                      </div>
                      <div className="bg-green-500 rounded-lg h-24"></div>
                    </div>
                    
                    {/* Video Badge - Top Right */}
                    <div className="absolute top-4 right-4">
                      <div className="bg-red-500 text-white px-3 py-1.5 rounded-full text-xs font-semibold flex items-center space-x-1.5 shadow-lg">
                        <Play className="w-3 h-3 fill-white" />
                        <span>Video</span>
                      </div>
                    </div>
                    
                    {/* Safesure Bank Badge - Bottom Left */}
                    <div className="absolute bottom-4 left-4">
                      <div className="bg-white px-3 py-2 rounded-lg shadow-xl flex items-center space-x-2">
                        <div className="w-7 h-7 bg-red-500 rounded flex items-center justify-center text-white text-xs font-bold">
                          S
                        </div>
                        <div className="text-xs">
                          <div className="font-semibold text-gray-900">Safesure Bank</div>
                          <div className="text-gray-500 text-[10px]">Sponsored · SafesureBank.com</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}