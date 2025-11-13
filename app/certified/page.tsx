'use client';

import { useState } from 'react';
import { Award, ArrowLeft, Star, MapPin, CheckCircle, TrendingUp, Users, Briefcase } from 'lucide-react';
import { mockKarigars } from '../data/mockData';
import Link from 'next/link';

export default function CertifiedPage() {
  const [selectedSkill, setSelectedSkill] = useState<string>('All');

  const skills = ['All', ...Array.from(new Set(mockKarigars.map(k => k.skill)))];
  const filteredKarigars = selectedSkill === 'All' 
    ? mockKarigars 
    : mockKarigars.filter(k => k.skill === selectedSkill);

  const stats = {
    totalCertified: mockKarigars.length,
    averageRating: (mockKarigars.reduce((sum, k) => sum + k.rating, 0) / mockKarigars.length).toFixed(1),
    totalJobs: mockKarigars.reduce((sum, k) => sum + k.completedJobs, 0),
    availableNow: mockKarigars.filter(k => k.availability === 'available').length,
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 via-white to-orange-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Link href="/" className="bg-linear-to-br from-blue-600 to-orange-500 p-2 rounded-xl">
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
        {/* Hero */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center space-x-2 bg-blue-100 text-blue-800 px-4 py-2 rounded-full mb-4">
            <CheckCircle className="w-5 h-5" />
            <span className="font-semibold">T-Certified Professionals</span>
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Meet Our Certified Karigars
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Every karigar has completed our 2-4 week bootcamp and earned T-Certification with verified skills, safety training, and digital literacy.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          <div className="bg-white rounded-xl shadow-md p-6 text-center">
            <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-1">{stats.totalCertified}</div>
            <div className="text-sm text-gray-600">T-Certified Karigars</div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 text-center">
            <div className="bg-yellow-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
              <Star className="w-6 h-6 text-yellow-600 fill-current" />
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-1">{stats.averageRating}</div>
            <div className="text-sm text-gray-600">Average Rating</div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 text-center">
            <div className="bg-green-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
              <Briefcase className="w-6 h-6 text-green-600" />
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-1">{stats.totalJobs}</div>
            <div className="text-sm text-gray-600">Jobs Completed</div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 text-center">
            <div className="bg-orange-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
              <CheckCircle className="w-6 h-6 text-orange-600" />
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-1">{stats.availableNow}</div>
            <div className="text-sm text-gray-600">Available Now</div>
          </div>
        </div>

        {/* Certification Info */}
        <div className="bg-linear-to-br from-blue-600 to-orange-500 rounded-2xl p-8 text-white mb-12">
          <h3 className="text-2xl font-bold mb-4">What is T-Certification?</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h4 className="font-semibold mb-2 flex items-center">
                <Award className="w-5 h-5 mr-2" />
                Skills Training
              </h4>
              <p className="text-blue-100 text-sm">
                2-4 week bootcamps covering practical tasks, safety procedures, and customer etiquette
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2 flex items-center">
                <TrendingUp className="w-5 h-5 mr-2" />
                Digital Profile
              </h4>
              <p className="text-blue-100 text-sm">
                Verified digital identity with skills, ratings, and job history for financial access
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2 flex items-center">
                <CheckCircle className="w-5 h-5 mr-2" />
                Quality Assurance
              </h4>
              <p className="text-blue-100 text-sm">
                Regular audits, customer ratings, and refresher courses ensure consistent quality
              </p>
            </div>
          </div>
        </div>

        {/* Filter */}
        <div className="mb-8">
          <label className="block text-sm font-medium text-gray-700 mb-3">Filter by Skill</label>
          <div className="flex flex-wrap gap-3">
            {skills.map(skill => (
              <button
                key={skill}
                onClick={() => setSelectedSkill(skill)}
                className={`px-6 py-2 rounded-full font-semibold transition-all ${
                  selectedSkill === skill
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                {skill}
              </button>
            ))}
          </div>
        </div>

        {/* Karigars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredKarigars.map((karigar) => (
            <div key={karigar.id} className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all overflow-hidden border border-gray-100">
              {/* Header */}
              <div className="bg-linear-to-br from-blue-500 to-orange-500 p-6 text-center relative">
                <div className="absolute top-3 right-3">
                  {karigar.verified && (
                    <CheckCircle className="w-6 h-6 text-white fill-current" />
                  )}
                </div>
                <div className="bg-white w-20 h-20 rounded-full flex items-center justify-center text-2xl font-bold text-blue-600 mx-auto mb-3">
                  {karigar.avatar}
                </div>
                <h3 className="text-white text-xl font-bold">{karigar.name}</h3>
                <p className="text-blue-100 text-sm">{karigar.skill}</p>
                <div className="flex items-center justify-center space-x-1 mt-2">
                  <Star className="w-4 h-4 text-white fill-current" />
                  <span className="text-white font-semibold">{karigar.rating}</span>
                </div>
              </div>

              {/* Body */}
              <div className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-gray-600 text-sm">Jobs Completed</span>
                  <span className="font-bold text-gray-900">{karigar.completedJobs}</span>
                </div>

                <div className="flex items-center text-gray-600 text-sm mb-3">
                  <MapPin className="w-4 h-4 mr-1" />
                  <span>{karigar.distance} km away</span>
                </div>

                <div className="mb-3">
                  <div className="text-center py-2 bg-gray-50 rounded-lg">
                    <div className="text-2xl font-bold text-gray-900">₹{karigar.hourlyRate}</div>
                    <div className="text-xs text-gray-500">per hour</div>
                  </div>
                </div>

                <div className={`text-center py-2 rounded-lg text-sm font-semibold mb-3 ${
                  karigar.availability === 'available' ? 'bg-green-100 text-green-800' :
                  karigar.availability === 'busy' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-gray-100 text-gray-800'
                }`}>
                  {karigar.availability.charAt(0).toUpperCase() + karigar.availability.slice(1)}
                </div>

                <Link
                  href={`/book/${karigar.id}`}
                  className={`w-full py-2 rounded-lg font-semibold text-center block transition-all text-sm ${
                    karigar.availability === 'available'
                      ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-md hover:shadow-lg'
                      : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  {karigar.availability === 'available' ? 'Book Now' : 'Not Available'}
                </Link>
              </div>
            </div>
          ))}
        </div>

        {filteredKarigars.length === 0 && (
          <div className="text-center py-16">
            <p className="text-gray-500 text-lg">No karigars found for this skill.</p>
          </div>
        )}

        {/* CTA */}
        <div className="mt-16 bg-white rounded-2xl shadow-xl p-8 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Want to Become T-Certified?
          </h3>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Join our training programs and gain verified skills, digital identity, and access to quality jobs with fair pay. Build your career with T-Karigar.
          </p>
          <button className="bg-linear-to-r from-blue-600 to-blue-700 text-white px-8 py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg hover:shadow-xl">
            Apply for Training
          </button>
        </div>
      </div>
    </div>
  );
}
