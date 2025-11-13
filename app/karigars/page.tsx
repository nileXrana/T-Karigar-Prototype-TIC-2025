'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { Award, MapPin, Star, Clock, CheckCircle, ArrowLeft, Filter } from 'lucide-react';
import { mockKarigars } from '../data/mockData';
import { Karigar } from '../types';
import Link from 'next/link';

export default function KarigarsPage() {
  const searchParams = useSearchParams();
  const skillFilter = searchParams.get('skill');
  
  const [karigars, setKarigars] = useState<Karigar[]>([]);
  const [selectedSkill, setSelectedSkill] = useState<string>(skillFilter || 'All');
  const [sortBy, setSortBy] = useState<'distance' | 'rating' | 'price'>('distance');

  useEffect(() => {
    let filtered = mockKarigars;
    
    if (selectedSkill !== 'All') {
      filtered = filtered.filter(k => k.skill === selectedSkill);
    }
    
    // Sort
    filtered = [...filtered].sort((a, b) => {
      if (sortBy === 'distance') return a.distance - b.distance;
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'price') return a.hourlyRate - b.hourlyRate;
      return 0;
    });
    
    setKarigars(filtered);
  }, [selectedSkill, sortBy]);

  const skills = ['All', 'Carpenter', 'Plumber', 'Electrician', 'Painter', 'Mason', 'Welder'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-orange-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Link href="/" className="bg-gradient-to-br from-blue-600 to-orange-500 p-2 rounded-xl">
                <Award className="w-8 h-8 text-white" />
              </Link>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">T-Karigar</h1>
                <p className="text-xs text-gray-500">Skill • Match • Trust</p>
              </div>
            </div>
            <Link href="/" className="flex items-center space-x-2 text-gray-600 hover:text-gray-900">
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Home</span>
            </Link>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filters */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <Filter className="w-5 h-5 text-gray-600" />
              <h2 className="text-lg font-semibold text-gray-900">Filter Karigars</h2>
            </div>
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <MapPin className="w-4 h-4" />
              <span>Near: Delhi NCR</span>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Skill</label>
              <select
                value={selectedSkill}
                onChange={(e) => setSelectedSkill(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
              >
                {skills.map(skill => (
                  <option key={skill} value={skill}>{skill}</option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Sort By</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
              >
                <option value="distance">Nearest First</option>
                <option value="rating">Highest Rated</option>
                <option value="price">Lowest Price</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="mb-4">
          <p className="text-gray-600">
            Showing <span className="font-semibold text-gray-900">{karigars.length}</span> T-Certified Karigars
            {selectedSkill !== 'All' && <span> for <span className="font-semibold text-blue-600">{selectedSkill}</span></span>}
          </p>
        </div>

        {/* Karigars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {karigars.map((karigar) => (
            <div key={karigar.id} className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all overflow-hidden border border-gray-100">
              {/* Avatar & Status */}
              <div className="bg-gradient-to-br from-blue-500 to-orange-500 p-6 relative">
                <div className="flex items-center justify-between mb-4">
                  <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold text-blue-600">
                    {karigar.avatar}
                  </div>
                  <div className="flex items-center space-x-2">
                    {karigar.verified && (
                      <CheckCircle className="w-6 h-6 text-white fill-current" />
                    )}
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      karigar.availability === 'available' ? 'bg-green-400 text-green-900' :
                      karigar.availability === 'busy' ? 'bg-yellow-400 text-yellow-900' :
                      'bg-gray-400 text-gray-900'
                    }`}>
                      {karigar.availability.charAt(0).toUpperCase() + karigar.availability.slice(1)}
                    </span>
                  </div>
                </div>
                <h3 className="text-white text-xl font-bold">{karigar.name}</h3>
                <p className="text-blue-100 text-sm">{karigar.skill}</p>
              </div>

              {/* Details */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-1">
                    <Star className="w-5 h-5 text-yellow-500 fill-current" />
                    <span className="font-semibold text-gray-900">{karigar.rating}</span>
                    <span className="text-gray-500 text-sm">({karigar.completedJobs} jobs)</span>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-gray-900">₹{karigar.hourlyRate}</div>
                    <div className="text-xs text-gray-500">per hour</div>
                  </div>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-gray-600 text-sm">
                    <MapPin className="w-4 h-4 mr-2" />
                    <span>{karigar.location} • {karigar.distance} km away</span>
                  </div>
                  <div className="flex items-center text-gray-600 text-sm">
                    <Clock className="w-4 h-4 mr-2" />
                    <span>Certified since {new Date(karigar.certificationDate).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })}</span>
                  </div>
                </div>

                {/* Specializations */}
                <div className="mb-4">
                  <p className="text-xs text-gray-500 mb-2">Specializations:</p>
                  <div className="flex flex-wrap gap-2">
                    {karigar.specializations.map((spec, idx) => (
                      <span key={idx} className="px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded-full">
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Button */}
                <Link
                  href={`/book/${karigar.id}`}
                  className={`w-full py-3 rounded-lg font-semibold text-center block transition-all ${
                    karigar.availability === 'available'
                      ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:from-blue-700 hover:to-blue-800 shadow-md hover:shadow-lg'
                      : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  {karigar.availability === 'available' ? 'Book Now' : 'Not Available'}
                </Link>
              </div>
            </div>
          ))}
        </div>

        {karigars.length === 0 && (
          <div className="text-center py-16">
            <p className="text-gray-500 text-lg">No karigars found matching your criteria.</p>
            <Link href="/karigars" className="text-blue-600 hover:text-blue-700 mt-2 inline-block">
              Clear filters
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
