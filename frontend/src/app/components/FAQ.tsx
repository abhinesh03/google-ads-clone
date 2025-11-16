'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'What is Google Ads?',
    answer: 'Google Ads is an online advertising platform where businesses can create ads to reach potential customers across Google Search, YouTube, and millions of websites.',
  },
  {
    question: 'How much does Google Ads cost?',
    answer: 'You set your own budget with Google Ads. You only pay when someone clicks your ad or calls your business. You can start with any budget and adjust it anytime.',
  },
  {
    question: 'How do I get started with Google Ads?',
    answer: 'Getting started is easy! Simply create an account, set your advertising goals, define your target audience, create your ads, and set your budget. Our guided setup process helps you every step of the way.',
  },
  {
    question: 'What is Performance Max?',
    answer: 'Performance Max is Google\'s AI-powered campaign type that helps you find customers across all of Google\'s channels including Search, Display, YouTube, Gmail, and more from a single campaign.',
  },
  {
    question: 'How do I measure success with Google Ads?',
    answer: 'Google Ads provides comprehensive analytics including impressions, clicks, conversions, and ROI. You can track which ads are performing best and make data-driven decisions to optimize your campaigns.',
  },
  {
    question: 'Can I target specific locations with my ads?',
    answer: 'Yes! You can target your ads to specific countries, regions, cities, or even a radius around your business location. This ensures your ads reach the most relevant audience.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="section-padding bg-white">
      <div className="container-custom max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-gray-600">
            Find answers to common questions about Google Ads
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-lg overflow-hidden hover:border-blue-300 transition-colors"
            >
              <button
                className="w-full px-6 py-4 text-left flex items-center justify-between bg-white hover:bg-gray-50 transition-colors"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="font-semibold text-gray-900">{faq.question}</span>
                <ChevronDown
                  className={`h-5 w-5 text-gray-500 transition-transform duration-200 ${
                    openIndex === index ? 'transform rotate-180' : ''
                  }`}
                />
              </button>
              {openIndex === index && (
                <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
                  <p className="text-gray-600">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-4">Still have questions?</p>
          <button className="btn-primary">Contact Support</button>
        </div>
      </div>
    </section>
  );
}