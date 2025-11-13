'use client';

import { useState, useEffect } from 'react';
import { useParams, useSearchParams, useRouter } from 'next/navigation';
import { Award, Star, ThumbsUp, CheckCircle, TrendingUp, Receipt, Home } from 'lucide-react';
import { mockKarigars } from '../../data/mockData';
import { Karigar } from '../../types';
import Link from 'next/link';

export default function FeedbackPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const router = useRouter();
  const [karigar, setKarigar] = useState<Karigar | null>(null);
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState('');
  const [workQuality, setWorkQuality] = useState(0);
  const [punctuality, setPunctuality] = useState(0);
  const [professionalism, setProfessionalism] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  
  const amount = searchParams.get('amount') || '0';
  const escrowAmount = Math.round(Number(amount) * 0.1);

  useEffect(() => {
    const foundKarigar = mockKarigars.find(k => k.id === params.id);
    setKarigar(foundKarigar || null);
  }, [params.id]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (!karigar) {
    return (
      <div className="min-h-screen bg-linear-to-br from-blue-50 via-white to-orange-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 mb-4">Invalid feedback request</p>
          <Link href="/karigars" className="text-blue-600 hover:text-blue-700">
            Back to Karigars
          </Link>
        </div>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-linear-to-br from-blue-50 via-white to-orange-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-2xl w-full">
          {/* Success Animation */}
          <div className="text-center mb-8">
            <div className="bg-green-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
              <CheckCircle className="w-12 h-12 text-green-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Thank You for Your Feedback!</h2>
            <p className="text-gray-600">Your review helps us maintain quality standards</p>
          </div>

          {/* Transaction Complete */}
          <div className="bg-linear-to-br from-blue-500 to-orange-500 rounded-xl p-6 text-white mb-6">
            <div className="text-center mb-4">
              <CheckCircle className="w-12 h-12 mx-auto mb-3" />
              <h3 className="text-2xl font-bold mb-2">Transaction Complete</h3>
              <p className="text-blue-100">Escrow amount has been released to the karigar</p>
            </div>
            
            <div className="bg-white/20 rounded-lg p-4 backdrop-blur-sm">
              <div className="flex justify-between items-center">
                <span className="text-blue-100">Released from Escrow</span>
                <span className="text-2xl font-bold">₹{escrowAmount}</span>
              </div>
            </div>
          </div>

          {/* Summary */}
          <div className="bg-gray-50 rounded-xl p-6 mb-6">
            <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
              <Receipt className="w-5 h-5 mr-2" />
              Transaction Summary
            </h3>
            
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Karigar</span>
                <span className="font-semibold text-gray-900">{karigar.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Your Rating</span>
                <div className="flex items-center space-x-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={`w-4 h-4 ${
                        star <= rating ? 'text-yellow-500 fill-current' : 'text-gray-300'
                      }`}
                    />
                  ))}
                  <span className="font-semibold text-gray-900 ml-1">{rating}.0</span>
                </div>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Total Paid</span>
                <span className="font-bold text-gray-900">₹{amount}</span>
              </div>
            </div>
          </div>

          {/* Digital Record Notice */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
            <div className="flex items-start space-x-3">
              <TrendingUp className="w-5 h-5 text-blue-600 mt-0.5" />
              <div className="text-sm text-blue-900">
                <p className="font-semibold mb-1">Digital Record Created</p>
                <p>This transaction has been recorded in both your and {karigar.name}'s digital profile. This creates a verifiable income trail for financial access and future opportunities.</p>
              </div>
            </div>
          </div>

          {/* Impact Statement */}
          <div className="bg-gradient-to-r from-orange-50 to-yellow-50 border border-orange-200 rounded-lg p-4 mb-6">
            <div className="flex items-start space-x-3">
              <ThumbsUp className="w-5 h-5 text-orange-600 mt-0.5" />
              <div className="text-sm text-orange-900">
                <p className="font-semibold mb-1">Building Trust & Opportunity</p>
                <p>Your positive rating helps {karigar.name} access better job opportunities and financial services. Quality ratings are key to our ecosystem of trust.</p>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="grid grid-cols-2 gap-4">
            <Link
              href="/certified"
              className="flex items-center justify-center space-x-2 px-6 py-3 border-2 border-blue-600 text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition-all"
            >
              <Award className="w-5 h-5" />
              <span>View All T-Certified</span>
            </Link>
            <Link
              href="/"
              className="flex items-center justify-center space-x-2 px-6 py-3 bg-linear-to-r from-blue-600 to-blue-700 text-white rounded-lg font-semibold hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg"
            >
              <Home className="w-5 h-5" />
              <span>Back to Home</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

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
          </div>
        </div>
      </header>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Rate Your Experience</h2>
            <p className="text-gray-600">Your feedback helps maintain quality and trust in our ecosystem</p>
          </div>

          {/* Karigar Info */}
          <div className="bg-linear-to-br from-blue-500 to-orange-500 rounded-xl p-6 mb-8">
            <div className="flex items-center justify-center space-x-4 text-white">
              <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center text-xl font-bold text-blue-600">
                {karigar.avatar}
              </div>
              <div>
                <h3 className="text-xl font-bold">{karigar.name}</h3>
                <p className="text-blue-100">{karigar.skill}</p>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Overall Rating */}
            <div>
              <label className="block text-lg font-semibold text-gray-900 mb-4 text-center">
                Overall Rating
              </label>
              <div className="flex justify-center space-x-3 mb-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                    className="transition-transform hover:scale-110"
                  >
                    <Star
                      className={`w-12 h-12 ${
                        star <= (hoverRating || rating)
                          ? 'text-yellow-500 fill-current'
                          : 'text-gray-300'
                      }`}
                    />
                  </button>
                ))}
              </div>
              <p className="text-center text-gray-600">
                {rating === 0 && 'Click to rate'}
                {rating === 1 && 'Poor'}
                {rating === 2 && 'Fair'}
                {rating === 3 && 'Good'}
                {rating === 4 && 'Very Good'}
                {rating === 5 && 'Excellent'}
              </p>
            </div>

            {/* Detailed Ratings */}
            <div className="bg-gray-50 rounded-xl p-6 space-y-6">
              <h3 className="font-semibold text-gray-900 mb-4">Rate Specific Aspects</h3>
              
              {/* Work Quality */}
              <div>
                <div className="flex justify-between mb-2">
                  <label className="text-sm font-medium text-gray-700">Work Quality</label>
                  <span className="text-sm text-gray-600">{workQuality}/5</span>
                </div>
                <div className="flex space-x-2">
                  {[1, 2, 3, 4, 5].map((val) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setWorkQuality(val)}
                      className={`flex-1 py-2 rounded-lg transition-all ${
                        val <= workQuality
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
                      }`}
                    >
                      {val}
                    </button>
                  ))}
                </div>
              </div>

              {/* Punctuality */}
              <div>
                <div className="flex justify-between mb-2">
                  <label className="text-sm font-medium text-gray-700">Punctuality</label>
                  <span className="text-sm text-gray-600">{punctuality}/5</span>
                </div>
                <div className="flex space-x-2">
                  {[1, 2, 3, 4, 5].map((val) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setPunctuality(val)}
                      className={`flex-1 py-2 rounded-lg transition-all ${
                        val <= punctuality
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
                      }`}
                    >
                      {val}
                    </button>
                  ))}
                </div>
              </div>

              {/* Professionalism */}
              <div>
                <div className="flex justify-between mb-2">
                  <label className="text-sm font-medium text-gray-700">Professionalism</label>
                  <span className="text-sm text-gray-600">{professionalism}/5</span>
                </div>
                <div className="flex space-x-2">
                  {[1, 2, 3, 4, 5].map((val) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setProfessionalism(val)}
                      className={`flex-1 py-2 rounded-lg transition-all ${
                        val <= professionalism
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
                      }`}
                    >
                      {val}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Comment */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Share Your Experience (Optional)
              </label>
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Tell us about your experience with this karigar..."
                rows={4}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
              />
            </div>

            {/* Escrow Notice */}
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                <div className="text-sm text-green-900">
                  <p className="font-semibold mb-1">Release Escrow Payment</p>
                  <p>By submitting this review, you confirm the job is complete and ₹{escrowAmount} held in escrow will be released to {karigar.name}.</p>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={rating === 0 || workQuality === 0 || punctuality === 0 || professionalism === 0}
              className="w-full bg-linear-to-r from-blue-600 to-blue-700 text-white py-4 rounded-lg font-semibold hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Submit Feedback & Release Payment
            </button>

            {(rating === 0 || workQuality === 0 || punctuality === 0 || professionalism === 0) && (
              <p className="text-sm text-gray-500 text-center">
                Please provide ratings for all aspects before submitting
              </p>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
