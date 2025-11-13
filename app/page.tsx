'use client';

import { useState } from 'react';
import { Search, MapPin, Award, Star, TrendingUp } from 'lucide-react';
import { skills } from './data/mockData';
import Link from 'next/link';

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-orange-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-br from-blue-600 to-orange-500 p-2 rounded-xl">
                <Award className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">T-Karigar</h1>
                <p className="text-xs text-gray-500">Skill • Match • Trust</p>
              </div>
            </div>
            <nav className="hidden md:flex space-x-8">
              <Link href="/" className="text-blue-600 font-medium">Home</Link>
              <Link href="/karigars" className="text-gray-600 hover:text-gray-900">Find Karigars</Link>
              <Link href="/certified" className="text-gray-600 hover:text-gray-900">T-Certified</Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold text-gray-900 mb-4">
            Find Trusted, <span className="text-blue-600">Certified Karigars</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Connect with skilled professionals verified through our training programs. 
            Quality work, fair pricing, and digital accountability.
          </p>
        </div>

        {/* Search Bar */}
        <div className="max-w-3xl mx-auto mb-16">
          <div className="bg-white rounded-2xl shadow-xl p-6">
            <div className="flex items-center space-x-4">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="What service do you need? (e.g., Carpenter, Plumber)"
                  className="w-full pl-12 pr-4 py-4 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Link 
                href={searchQuery ? `/karigars?skill=${encodeURIComponent(searchQuery)}` : '/karigars'}
                className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-4 rounded-xl font-semibold hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg hover:shadow-xl"
              >
                Search
              </Link>
            </div>
            <div className="flex items-center space-x-2 mt-4 text-sm text-gray-500">
              <MapPin className="w-4 h-4" />
              <span>Showing results near: Delhi NCR</span>
            </div>
          </div>
        </div>

        {/* Skills Grid */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Popular Services</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {skills.map((skill) => (
              <Link
                key={skill.name}
                href={`/karigars?skill=${encodeURIComponent(skill.name)}`}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-all hover:-translate-y-1 cursor-pointer border border-gray-100"
              >
                <div className="text-4xl mb-3 text-center">{skill.icon}</div>
                <h4 className="font-semibold text-gray-900 text-center mb-1">{skill.name}</h4>
                <p className="text-sm text-gray-500 text-center">{skill.count} certified</p>
              </Link>
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <div className="bg-gradient-to-r from-blue-600 to-orange-500 rounded-2xl p-8 text-white">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">2,500+</div>
              <div className="text-blue-100">T-Certified Karigars</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">45,000+</div>
              <div className="text-blue-100">Jobs Completed</div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center space-x-1 mb-2">
                <span className="text-4xl font-bold">4.7</span>
                <Star className="w-8 h-8 fill-yellow-300 text-yellow-300" />
              </div>
              <div className="text-blue-100">Average Rating</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">98%</div>
              <div className="text-blue-100">Customer Satisfaction</div>
            </div>
          </div>
        </div>

        {/* How It Works */}
        <div className="mt-16">
          <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">How T-Karigar Works</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-blue-600" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">1. Skill & Certify</h4>
              <p className="text-gray-600 text-sm">Karigars complete 2-4 week bootcamps and get T-Certified with verified skills</p>
            </div>
            <div className="text-center">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-orange-600" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">2. Match & Deploy</h4>
              <p className="text-gray-600 text-sm">AI-powered matching based on skills, location, ratings, and availability</p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-green-600" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">3. Quality & Trust</h4>
              <p className="text-gray-600 text-sm">Customer ratings, field audits, and escrow system ensure quality work</p>
            </div>
            <div className="text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8 text-purple-600" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">4. Digitize & Record</h4>
              <p className="text-gray-600 text-sm">Digital invoices and earnings dashboard create income trails for financial access</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
