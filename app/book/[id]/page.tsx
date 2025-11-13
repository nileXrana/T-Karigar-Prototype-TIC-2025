'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Award, ArrowLeft, MapPin, Star, Clock, CheckCircle, Calendar, DollarSign } from 'lucide-react';
import { mockKarigars } from '../../data/mockData';
import { Karigar } from '../../types';
import Link from 'next/link';

export default function BookingPage() {
  const params = useParams();
  const router = useRouter();
  const [karigar, setKarigar] = useState<Karigar | null>(null);
  const [jobTitle, setJobTitle] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [jobDate, setJobDate] = useState('');
  const [jobTime, setJobTime] = useState('');
  const [estimatedHours, setEstimatedHours] = useState(2);
  const [address, setAddress] = useState('');
  const [step, setStep] = useState<'details' | 'confirm' | 'matched'>('details');

  useEffect(() => {
    const foundKarigar = mockKarigars.find(k => k.id === params.id);
    setKarigar(foundKarigar || null);
  }, [params.id]);

  if (!karigar) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-orange-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 mb-4">Karigar not found</p>
          <Link href="/karigars" className="text-blue-600 hover:text-blue-700">
            Back to Karigars
          </Link>
        </div>
      </div>
    );
  }

  const estimatedPrice = karigar.hourlyRate * estimatedHours;
  const platformFee = Math.round(estimatedPrice * 0.05);
  const totalPrice = estimatedPrice + platformFee;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 'details') {
      setStep('confirm');
    } else if (step === 'confirm') {
      setStep('matched');
      // Simulate navigation to payment after 2 seconds
      setTimeout(() => {
        router.push(`/payment/${karigar.id}?amount=${totalPrice}`);
      }, 2000);
    }
  };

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
            <Link href="/karigars" className="flex items-center space-x-2 text-gray-600 hover:text-gray-900">
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Search</span>
            </Link>
          </div>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {step === 'matched' ? (
          // Success Screen
          <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
            <div className="mb-6">
              <div className="bg-green-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-12 h-12 text-green-600" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Successfully Matched!</h2>
              <p className="text-gray-600">Your booking request has been confirmed</p>
            </div>

            <div className="bg-gradient-to-br from-blue-500 to-orange-500 rounded-xl p-6 text-white mb-6">
              <div className="flex items-center justify-center space-x-4 mb-4">
                <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center text-xl font-bold text-blue-600">
                  {karigar.avatar}
                </div>
                <div className="text-left">
                  <h3 className="text-xl font-bold">{karigar.name}</h3>
                  <p className="text-blue-100">{karigar.skill}</p>
                  <div className="flex items-center space-x-1 mt-1">
                    <Star className="w-4 h-4 fill-current" />
                    <span className="font-semibold">{karigar.rating}</span>
                  </div>
                </div>
              </div>
              <div className="border-t border-blue-400 pt-4">
                <p className="text-sm text-blue-100 mb-2">Estimated arrival time</p>
                <p className="text-2xl font-bold">30-45 minutes</p>
              </div>
            </div>

            <div className="space-y-3 text-left mb-6">
              <div className="flex justify-between py-2 border-b border-gray-200">
                <span className="text-gray-600">Job</span>
                <span className="font-semibold text-gray-900">{jobTitle}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-200">
                <span className="text-gray-600">Date & Time</span>
                <span className="font-semibold text-gray-900">{jobDate} at {jobTime}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-200">
                <span className="text-gray-600">Estimated Cost</span>
                <span className="font-semibold text-gray-900">₹{totalPrice}</span>
              </div>
            </div>

            <p className="text-sm text-gray-600 mb-6">
              Redirecting to payment...
            </p>

            <div className="animate-pulse flex justify-center">
              <div className="h-2 bg-blue-600 rounded-full w-32"></div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Karigar Info */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl shadow-md overflow-hidden sticky top-8">
                <div className="bg-gradient-to-br from-blue-500 to-orange-500 p-6">
                  <div className="bg-white w-20 h-20 rounded-full flex items-center justify-center text-2xl font-bold text-blue-600 mx-auto mb-4">
                    {karigar.avatar}
                  </div>
                  <h3 className="text-white text-xl font-bold text-center">{karigar.name}</h3>
                  <p className="text-blue-100 text-center">{karigar.skill}</p>
                  {karigar.verified && (
                    <div className="flex items-center justify-center space-x-2 mt-3">
                      <CheckCircle className="w-5 h-5 text-white" />
                      <span className="text-white text-sm font-semibold">T-Certified</span>
                    </div>
                  )}
                </div>

                <div className="p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-1">
                      <Star className="w-5 h-5 text-yellow-500 fill-current" />
                      <span className="font-semibold text-gray-900">{karigar.rating}</span>
                    </div>
                    <span className="text-gray-600 text-sm">{karigar.completedJobs} jobs</span>
                  </div>

                  <div className="flex items-center text-gray-600 text-sm">
                    <MapPin className="w-4 h-4 mr-2" />
                    <span>{karigar.distance} km away</span>
                  </div>

                  <div className="flex items-center text-gray-600 text-sm">
                    <Clock className="w-4 h-4 mr-2" />
                    <span>Available Now</span>
                  </div>

                  <div className="pt-4 border-t border-gray-200">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-gray-900">₹{karigar.hourlyRate}</div>
                      <div className="text-sm text-gray-500">per hour</div>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs text-gray-500 mb-2">Specializations:</p>
                    <div className="flex flex-wrap gap-2">
                      {karigar.specializations.map((spec, idx) => (
                        <span key={idx} className="px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded-full">
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Booking Form */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-xl shadow-md p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  {step === 'details' ? 'Job Details' : 'Confirm Booking'}
                </h2>

                {step === 'details' ? (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Job Title <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={jobTitle}
                        onChange={(e) => setJobTitle(e.target.value)}
                        placeholder="e.g., Fix Kitchen Cabinet"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Job Description <span className="text-red-500">*</span>
                      </label>
                      <textarea
                        required
                        value={jobDescription}
                        onChange={(e) => setJobDescription(e.target.value)}
                        placeholder="Describe the work that needs to be done..."
                        rows={4}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Date <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="date"
                          required
                          value={jobDate}
                          onChange={(e) => setJobDate(e.target.value)}
                          min={new Date().toISOString().split('T')[0]}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Time <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="time"
                          required
                          value={jobTime}
                          onChange={(e) => setJobTime(e.target.value)}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Estimated Duration: {estimatedHours} hour(s)
                      </label>
                      <input
                        type="range"
                        min="1"
                        max="8"
                        value={estimatedHours}
                        onChange={(e) => setEstimatedHours(Number(e.target.value))}
                        className="w-full"
                      />
                      <div className="flex justify-between text-xs text-gray-500 mt-1">
                        <span>1 hour</span>
                        <span>8 hours</span>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Service Address <span className="text-red-500">*</span>
                      </label>
                      <textarea
                        required
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="Enter complete address..."
                        rows={3}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                      />
                    </div>

                    {/* Price Estimate */}
                    <div className="bg-blue-50 rounded-lg p-4 space-y-2">
                      <h3 className="font-semibold text-gray-900 mb-3">Price Estimate</h3>
                      <div className="flex justify-between text-gray-700">
                        <span>Service ({estimatedHours} hours × ₹{karigar.hourlyRate})</span>
                        <span>₹{estimatedPrice}</span>
                      </div>
                      <div className="flex justify-between text-gray-700">
                        <span>Platform Fee (5%)</span>
                        <span>₹{platformFee}</span>
                      </div>
                      <div className="border-t border-blue-200 pt-2 mt-2">
                        <div className="flex justify-between font-bold text-gray-900 text-lg">
                          <span>Total Estimate</span>
                          <span>₹{totalPrice}</span>
                        </div>
                      </div>
                      <p className="text-xs text-gray-600 mt-2">
                        * Final price may vary based on actual time and materials used
                      </p>
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-4 rounded-lg font-semibold hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg hover:shadow-xl"
                    >
                      Continue to Confirmation
                    </button>
                  </form>
                ) : (
                  // Confirmation Step
                  <div>
                    <div className="bg-gray-50 rounded-lg p-6 space-y-4 mb-6">
                      <h3 className="font-semibold text-gray-900 text-lg mb-4">Review Your Booking</h3>
                      
                      <div className="space-y-3">
                        <div className="flex justify-between py-2 border-b border-gray-200">
                          <span className="text-gray-600">Job</span>
                          <span className="font-semibold text-gray-900">{jobTitle}</span>
                        </div>
                        <div className="py-2 border-b border-gray-200">
                          <span className="text-gray-600 block mb-1">Description</span>
                          <p className="text-gray-900 text-sm">{jobDescription}</p>
                        </div>
                        <div className="flex justify-between py-2 border-b border-gray-200">
                          <span className="text-gray-600">Date & Time</span>
                          <span className="font-semibold text-gray-900">{jobDate} at {jobTime}</span>
                        </div>
                        <div className="flex justify-between py-2 border-b border-gray-200">
                          <span className="text-gray-600">Duration</span>
                          <span className="font-semibold text-gray-900">{estimatedHours} hour(s)</span>
                        </div>
                        <div className="py-2 border-b border-gray-200">
                          <span className="text-gray-600 block mb-1">Address</span>
                          <p className="text-gray-900 text-sm">{address}</p>
                        </div>
                        <div className="flex justify-between py-2 font-bold text-lg">
                          <span className="text-gray-900">Total Cost</span>
                          <span className="text-blue-600">₹{totalPrice}</span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 mb-6">
                      <h4 className="font-semibold text-orange-900 mb-2">Important Information</h4>
                      <ul className="text-sm text-orange-800 space-y-1">
                        <li>• Payment will be held in escrow until job completion</li>
                        <li>• You can rate the karigar after the job is completed</li>
                        <li>• Cancellation charges may apply if cancelled within 2 hours</li>
                      </ul>
                    </div>

                    <div className="flex space-x-4">
                      <button
                        onClick={() => setStep('details')}
                        className="flex-1 bg-gray-200 text-gray-700 py-4 rounded-lg font-semibold hover:bg-gray-300 transition-all"
                      >
                        Back to Edit
                      </button>
                      <button
                        onClick={handleSubmit}
                        className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white py-4 rounded-lg font-semibold hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg hover:shadow-xl"
                      >
                        Confirm Booking
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
