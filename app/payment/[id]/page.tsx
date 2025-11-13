'use client';

import { useState, useEffect } from 'react';
import { useParams, useSearchParams, useRouter } from 'next/navigation';
import { Award, ArrowLeft, CreditCard, Shield, CheckCircle, Wallet, Building } from 'lucide-react';
import { mockKarigars } from '../../data/mockData';
import { Karigar } from '../../types';
import Link from 'next/link';

export default function PaymentPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const router = useRouter();
  const [karigar, setKarigar] = useState<Karigar | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'upi' | 'wallet'>('card');
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState(false);
  
  const amount = searchParams.get('amount') || '0';
  const escrowAmount = Math.round(Number(amount) * 0.1); // 10% held in escrow
  const immediatePayment = Number(amount) - escrowAmount;

  useEffect(() => {
    const foundKarigar = mockKarigars.find(k => k.id === params.id);
    setKarigar(foundKarigar || null);
  }, [params.id]);

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    setProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      setProcessing(false);
      setSuccess(true);
      
      // Redirect to feedback after 2 seconds
      setTimeout(() => {
        router.push(`/feedback/${karigar?.id}?amount=${amount}`);
      }, 2000);
    }, 2000);
  };

  if (!karigar) {
    return (
      <div className="min-h-screen bg-linear-to-br from-blue-50 via-white to-orange-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 mb-4">Invalid payment request</p>
          <Link href="/karigars" className="text-blue-600 hover:text-blue-700">
            Back to Karigars
          </Link>
        </div>
      </div>
    );
  }

  if (success) {
    return (
      <div className="min-h-screen bg-linear-to-br from-blue-50 via-white to-orange-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center">
          <div className="bg-green-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-12 h-12 text-green-600" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Payment Successful!</h2>
          <p className="text-gray-600 mb-6">Your payment has been processed securely</p>
          
          <div className="bg-blue-50 rounded-lg p-4 mb-6">
            <div className="flex justify-between mb-2">
              <span className="text-gray-700">Amount Paid</span>
              <span className="font-bold text-gray-900">₹{immediatePayment}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-700">Held in Escrow</span>
              <span className="font-bold text-orange-600">₹{escrowAmount}</span>
            </div>
          </div>

          <p className="text-sm text-gray-600 mb-4">
            ₹{escrowAmount} will be released after you confirm job completion and provide feedback.
          </p>

          <p className="text-sm text-gray-500">Redirecting to feedback form...</p>
          
          <div className="animate-pulse flex justify-center mt-4">
            <div className="h-2 bg-blue-600 rounded-full w-32"></div>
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
            <Link href="/karigars" className="flex items-center space-x-2 text-gray-600 hover:text-gray-900">
              <ArrowLeft className="w-5 h-5" />
              <span>Back</span>
            </Link>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Left Column - Order Summary */}
          <div className="md:col-span-1">
            <div className="bg-white rounded-xl shadow-md p-6 sticky top-8">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Order Summary</h3>
              
              <div className="bg-linear-to-br from-blue-500 to-orange-500 rounded-lg p-4 mb-4">
                <div className="flex items-center space-x-3">
                  <div className="bg-white w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold text-blue-600">
                    {karigar.avatar}
                  </div>
                  <div className="text-white">
                    <p className="font-semibold">{karigar.name}</p>
                    <p className="text-sm text-blue-100">{karigar.skill}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-3 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Service Cost</span>
                  <span className="font-semibold text-gray-900">₹{amount}</span>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-4">
                <div className="flex justify-between mb-2">
                  <span className="text-gray-900 font-semibold">Pay Now</span>
                  <span className="text-green-600 font-bold">₹{immediatePayment}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-900 font-semibold">Held in Escrow</span>
                  <span className="text-orange-600 font-bold">₹{escrowAmount}</span>
                </div>
              </div>

              <div className="bg-blue-50 rounded-lg p-3 mt-4">
                <div className="flex items-start space-x-2">
                  <Shield className="w-5 h-5 text-blue-600 mt-0.5" />
                  <div className="text-xs text-blue-900">
                    <p className="font-semibold mb-1">Escrow Protection</p>
                    <p>₹{escrowAmount} will be held until you confirm job completion. This protects both parties.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Payment Form */}
          <div className="md:col-span-2">
            <div className="bg-white rounded-xl shadow-md p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Complete Payment</h2>

              {/* Payment Method Selection */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Select Payment Method
                </label>
                <div className="grid grid-cols-3 gap-4">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`p-4 border-2 rounded-lg transition-all ${
                      paymentMethod === 'card'
                        ? 'border-blue-600 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <CreditCard className={`w-8 h-8 mx-auto mb-2 ${
                      paymentMethod === 'card' ? 'text-blue-600' : 'text-gray-400'
                    }`} />
                    <p className={`text-sm font-semibold ${
                      paymentMethod === 'card' ? 'text-blue-900' : 'text-gray-700'
                    }`}>Card</p>
                  </button>
                  
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('upi')}
                    className={`p-4 border-2 rounded-lg transition-all ${
                      paymentMethod === 'upi'
                        ? 'border-blue-600 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <Building className={`w-8 h-8 mx-auto mb-2 ${
                      paymentMethod === 'upi' ? 'text-blue-600' : 'text-gray-400'
                    }`} />
                    <p className={`text-sm font-semibold ${
                      paymentMethod === 'upi' ? 'text-blue-900' : 'text-gray-700'
                    }`}>UPI</p>
                  </button>
                  
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('wallet')}
                    className={`p-4 border-2 rounded-lg transition-all ${
                      paymentMethod === 'wallet'
                        ? 'border-blue-600 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <Wallet className={`w-8 h-8 mx-auto mb-2 ${
                      paymentMethod === 'wallet' ? 'text-blue-600' : 'text-gray-400'
                    }`} />
                    <p className={`text-sm font-semibold ${
                      paymentMethod === 'wallet' ? 'text-blue-900' : 'text-gray-700'
                    }`}>Wallet</p>
                  </button>
                </div>
              </div>

              {/* Payment Form */}
              <form onSubmit={handlePayment}>
                {paymentMethod === 'card' && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Card Number
                      </label>
                      <input
                        type="text"
                        placeholder="1234 5678 9012 3456"
                        required
                        maxLength={19}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Cardholder Name
                      </label>
                      <input
                        type="text"
                        placeholder="John Doe"
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                      />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Expiry Date
                        </label>
                        <input
                          type="text"
                          placeholder="MM/YY"
                          required
                          maxLength={5}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          CVV
                        </label>
                        <input
                          type="text"
                          placeholder="123"
                          required
                          maxLength={3}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {paymentMethod === 'upi' && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        UPI ID
                      </label>
                      <input
                        type="text"
                        placeholder="yourname@upi"
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                      />
                    </div>
                    <div className="bg-gray-50 rounded-lg p-4 text-center">
                      <p className="text-sm text-gray-600 mb-2">Or scan QR code to pay</p>
                      <div className="bg-white border-2 border-gray-200 rounded-lg p-4 inline-block">
                        <div className="w-32 h-32 bg-gray-200 rounded flex items-center justify-center">
                          <p className="text-gray-500 text-xs">QR Code</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {paymentMethod === 'wallet' && (
                  <div className="space-y-4">
                    <div className="bg-gray-50 rounded-lg p-4">
                      <p className="text-sm text-gray-700 mb-3">Select Wallet</p>
                      <div className="space-y-2">
                        <button type="button" className="w-full text-left px-4 py-3 bg-white border border-gray-200 rounded-lg hover:border-blue-500 transition-all">
                          <span className="font-semibold text-gray-900">Paytm Wallet</span>
                        </button>
                        <button type="button" className="w-full text-left px-4 py-3 bg-white border border-gray-200 rounded-lg hover:border-blue-500 transition-all">
                          <span className="font-semibold text-gray-900">PhonePe Wallet</span>
                        </button>
                        <button type="button" className="w-full text-left px-4 py-3 bg-white border border-gray-200 rounded-lg hover:border-blue-500 transition-all">
                          <span className="font-semibold text-gray-900">Google Pay</span>
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* Security Notice */}
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 mt-6 mb-6">
                  <div className="flex items-start space-x-3">
                    <Shield className="w-5 h-5 text-green-600 mt-0.5" />
                    <div className="text-sm text-green-900">
                      <p className="font-semibold mb-1">Secure Payment</p>
                      <p>Your payment is encrypted and secure. We never store your card details.</p>
                    </div>
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={processing}
                  className="w-full bg-linear-to-r from-blue-600 to-blue-700 text-white py-4 rounded-lg font-semibold hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                >
                  {processing ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                      <span>Processing Payment...</span>
                    </>
                  ) : (
                    <span>Pay ₹{immediatePayment} Now</span>
                  )}
                </button>

                <p className="text-xs text-gray-500 text-center mt-4">
                  By completing this payment, you agree to T-Karigar's Terms of Service
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
