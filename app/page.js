'use client';
import React, { useState, useEffect } from 'react';
import { MapPin, Navigation, Clock, Star, Phone, Shield, TrendingUp, CreditCard, Smartphone, DollarSign, Menu, X, User, History, Settings, HelpCircle, LogOut, CheckCircle } from 'lucide-react';

export default function GloveRideApp() {
  const [screen, setScreen] = useState('splash');
  const [userType, setUserType] = useState(null);
  const [showMenu, setShowMenu] = useState(false);
  const [rideStatus, setRideStatus] = useState('idle');
  const [selectedPayment, setSelectedPayment] = useState('mpesa');
  const [rating, setRating] = useState(0);
  const [eta, setEta] = useState(5);

  useEffect(() => {
    if (screen === 'splash') {
      setTimeout(() => setScreen('welcome'), 2500);
    }
  }, [screen]);

  useEffect(() => {
    if (rideStatus === 'arriving' && eta > 0) {
      const interval = setInterval(() => {
        setEta(prev => Math.max(0, prev - 1));
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [rideStatus, eta]);

  const GloveIcon = ({ className, animate }) => (
    <svg className={className} viewBox="0 0 100 100" fill="none">
      <path
        d="M30 80 L30 40 M40 80 L40 30 M50 80 L50 25 M60 80 L60 30 M70 80 L70 40 M25 40 C25 30 30 25 40 25 L60 25 C70 25 75 30 75 40 L75 80 C75 85 70 90 60 90 L40 90 C30 90 25 85 25 80 Z"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={animate ? "animate-pulse" : ""}
      />
    </svg>
  );

  if (screen === 'splash') {
    return (
      <div className="h-screen bg-black flex flex-col items-center justify-center">
        <div className="animate-bounce">
          <GloveIcon className="w-24 h-24 text-lime-400" animate />
        </div>
        <h1 className="text-4xl font-bold text-white mt-6 tracking-wider">GloveRide</h1>
        <p className="text-lime-400 mt-2 text-sm">Fits Like A Glove</p>
      </div>
    );
  }

  if (screen === 'welcome') {
    return (
      <div className="h-screen bg-black flex flex-col">
        <div className="flex-1 flex flex-col items-center justify-center px-6">
          <GloveIcon className="w-20 h-20 text-lime-400 mb-6" />
          <h1 className="text-3xl font-bold text-white mb-2">Welcome to GloveRide</h1>
          <p className="text-gray-400 text-center mb-12">Your perfect ride, every time</p>
          
          <div className="w-full max-w-sm space-y-4">
            <button
              onClick={() => { setUserType('rider'); setScreen('login'); }}
              className="w-full bg-lime-400 text-black py-4 rounded-2xl font-semibold text-lg shadow-lg shadow-lime-400/20 hover:bg-lime-300 transition-all"
            >
              I am a Rider
            </button>
            <button
              onClick={() => { setUserType('driver'); setScreen('login'); }}
              className="w-full bg-white text-black py-4 rounded-2xl font-semibold text-lg hover:bg-gray-200 transition-all"
            >
              I am a Driver
            </button>
          </div>
        </div>
        <div className="p-6 text-center text-gray-500 text-sm">
          By continuing, you agree to our Terms and Privacy Policy
        </div>
      </div>
    );
  }

  if (screen === 'login') {
    return (
      <div className="h-screen bg-black flex flex-col px-6 pt-16">
        <button onClick={() => setScreen('welcome')} className="text-gray-400 mb-8">← Back</button>
        <h1 className="text-3xl font-bold text-white mb-2">
          {userType === 'rider' ? 'Rider Login' : 'Driver Login'}
        </h1>
        <p className="text-gray-400 mb-8">Enter your phone number to continue</p>
        
        <div className="space-y-4">
          <div>
            <label className="text-gray-400 text-sm mb-2 block">Phone Number</label>
            <input
              type="tel"
              placeholder="+254 700 000 000"
              className="w-full bg-gray-900 text-white px-4 py-4 rounded-xl border border-gray-800 focus:border-lime-400 focus:outline-none"
            />
          </div>
          
          <button
            onClick={() => setScreen(userType === 'rider' ? 'riderHome' : 'driverHome')}
            className="w-full bg-lime-400 text-black py-4 rounded-xl font-semibold text-lg shadow-lg shadow-lime-400/20 hover:bg-lime-300 transition-all mt-8"
          >
            Send OTP
          </button>
        </div>
        
        <div className="mt-6 text-center">
          <p className="text-gray-500 text-sm">
            Don't have an account? <button className="text-lime-400 font-semibold">Sign Up</button>
          </p>
        </div>
      </div>
    );
  }

  if (screen === 'riderHome' && rideStatus === 'idle') {
    return (
      <div className="h-screen bg-black flex flex-col">
        <div className="p-6 flex items-center justify-between">
          <button onClick={() => setShowMenu(!showMenu)} className="text-white">
            <Menu className="w-6 h-6" />
          </button>
          <GloveIcon className="w-8 h-8 text-lime-400" />
          <button className="text-white">
            <User className="w-6 h-6" />
          </button>
        </div>

        {showMenu && (
          <div className="fixed inset-0 z-50 bg-black/80" onClick={() => setShowMenu(false)}>
            <div className="w-80 h-full bg-gray-900 p-6" onClick={e => e.stopPropagation()}>
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-white text-xl font-bold">Menu</h2>
                <button onClick={() => setShowMenu(false)} className="text-gray-400">
                  <X className="w-6 h-6" />
                </button>
              </div>
              <div className="space-y-4">
                <button className="w-full flex items-center text-white py-3 px-4 rounded-lg hover:bg-gray-800">
                  <User className="w-5 h-5 mr-3" />
                  <span>Profile</span>
                </button>
                <button className="w-full flex items-center text-white py-3 px-4 rounded-lg hover:bg-gray-800">
                  <History className="w-5 h-5 mr-3" />
                  <span>Ride History</span>
                </button>
                <button className="w-full flex items-center text-white py-3 px-4 rounded-lg hover:bg-gray-800">
                  <CreditCard className="w-5 h-5 mr-3" />
                  <span>Payment Methods</span>
                </button>
                <button className="w-full flex items-center text-white py-3 px-4 rounded-lg hover:bg-gray-800">
                  <Settings className="w-5 h-5 mr-3" />
                  <span>Settings</span>
                </button>
                <button className="w-full flex items-center text-white py-3 px-4 rounded-lg hover:bg-gray-800">
                  <HelpCircle className="w-5 h-5 mr-3" />
                  <span>Help and Support</span>
                </button>
                <button 
                  onClick={() => setScreen('welcome')}
                  className="w-full flex items-center text-red-400 py-3 px-4 rounded-lg hover:bg-gray-800 mt-8"
                >
                  <LogOut className="w-5 h-5 mr-3" />
                  <span>Logout</span>
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="flex-1 bg-gray-900 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900">
            <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-lime-400 rounded-full animate-pulse"></div>
            <div className="absolute top-1/2 right-1/3 w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
            <div className="absolute bottom-1/3 left-1/2 w-2 h-2 bg-lime-400 rounded-full animate-pulse"></div>
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <MapPin className="w-16 h-16 text-lime-400 mx-auto mb-4" />
              <p className="text-gray-400">Map View</p>
            </div>
          </div>
        </div>

        <div className="bg-gray-900 rounded-t-3xl p-6 border-t border-gray-800">
          <div className="w-12 h-1 bg-gray-700 rounded-full mx-auto mb-6"></div>
          
          <div className="space-y-4 mb-6">
            <div className="flex items-center bg-black rounded-xl p-4">
              <div className="w-3 h-3 bg-lime-400 rounded-full mr-3"></div>
              <input
                type="text"
                placeholder="Your current location"
                className="flex-1 bg-transparent text-white placeholder-gray-500 focus:outline-none"
                defaultValue="Nairobi CBD"
              />
            </div>
            
            <div className="flex items-center bg-black rounded-xl p-4">
              <div className="w-3 h-3 bg-red-400 rounded-full mr-3"></div>
              <input
                type="text"
                placeholder="Where to?"
                className="flex-1 bg-transparent text-white placeholder-gray-500 focus:outline-none"
              />
            </div>
          </div>

          <button
            onClick={() => setRideStatus('booking')}
            className="w-full bg-lime-400 text-black py-4 rounded-xl font-semibold text-lg shadow-lg shadow-lime-400/20 hover:bg-lime-300 transition-all"
          >
            Request GloveRide
          </button>
        </div>
      </div>
    );
  }

  if (rideStatus === 'booking') {
    return (
      <div className="h-screen bg-black flex flex-col">
        <div className="p-6">
          <button onClick={() => setRideStatus('idle')} className="text-gray-400">← Back</button>
        </div>

        <div className="flex-1 px-6 overflow-auto">
          <h1 className="text-2xl font-bold text-white mb-6">Confirm Your Ride</h1>
          
          <div className="bg-gray-900 rounded-2xl p-6 mb-6">
            <div className="flex items-start mb-4">
              <div className="flex-1">
                <div className="flex items-center mb-2">
                  <div className="w-3 h-3 bg-lime-400 rounded-full mr-3"></div>
                  <p className="text-white">Nairobi CBD</p>
                </div>
                <div className="border-l-2 border-dashed border-gray-700 ml-1.5 h-8"></div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-red-400 rounded-full mr-3"></div>
                  <p className="text-white">Westlands Mall</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-gray-400 text-sm">Distance</p>
                <p className="text-white font-semibold">8.5 km</p>
              </div>
            </div>
            
            <div className="border-t border-gray-800 pt-4 mt-4">
              <div className="flex justify-between items-center mb-3">
                <span className="text-gray-400">Base Fare</span>
                <span className="text-white">KSh 50</span>
              </div>
              <div className="flex justify-between items-center mb-3">
                <span className="text-gray-400">Per KM</span>
                <span className="text-white">KSh 170</span>
              </div>
              <div className="flex justify-between items-center pt-3 border-t border-gray-800">
                <span className="text-white font-semibold text-lg">Total Fare</span>
                <span className="text-lime-400 font-bold text-xl">KSh 220</span>
              </div>
            </div>
          </div>

          <div className="bg-gray-900 rounded-2xl p-6 mb-6">
            <h3 className="text-white font-semibold mb-4">Payment Method</h3>
            <div className="space-y-3">
              <button
                onClick={() => setSelectedPayment('mpesa')}
                className={`w-full flex items-center justify-between p-4 rounded-xl border-2 transition-all ${selectedPayment === 'mpesa' ? 'border-lime-400 bg-lime-400/10' : 'border-gray-800'}`}
              >
                <div className="flex items-center">
                  <Smartphone className="w-5 h-5 text-lime-400 mr-3" />
                  <span className="text-white font-semibold">M-Pesa</span>
                </div>
                {selectedPayment === 'mpesa' && <CheckCircle className="w-5 h-5 text-lime-400" />}
              </button>
              
              <button
                onClick={() => setSelectedPayment('card')}
                className={`w-full flex items-center justify-between p-4 rounded-xl border-2 transition-all ${selectedPayment === 'card' ? 'border-lime-400 bg-lime-400/10' : 'border-gray-800'}`}
              >
                <div className="flex items-center">
                  <CreditCard className="w-5 h-5 text-white mr-3" />
                  <span className="text-white font-semibold">Card</span>
                </div>
                {selectedPayment === 'card' && <CheckCircle className="w-5 h-5 text-lime-400" />}
              </button>
              
              <button
                onClick={() => setSelectedPayment('cash')}
                className={`w-full flex items-center justify-between p-4 rounded-xl border-2 transition-all ${selectedPayment === 'cash' ? 'border-lime-400 bg-lime-400/10' : 'border-gray-800'}`}
              >
                <div className="flex items-center">
                  <DollarSign className="w-5 h-5 text-white mr-3" />
                  <span className="text-white font-semibold">Cash</span>
                </div>
                {selectedPayment === 'cash' && <CheckCircle className="w-5 h-5 text-lime-400" />}
              </button>
            </div>
          </div>
        </div>

        <div className="p-6">
          <button
            onClick={() => setRideStatus('searching')}
            className="w-full bg-lime-400 text-black py-4 rounded-xl font-semibold text-lg shadow-lg shadow-lime-400/20"
          >
            Confirm and Find Driver
          </button>
        </div>
      </div>
    );
  }

  if (rideStatus === 'searching') {
    return (
      <div className="h-screen bg-black flex flex-col items-center justify-center px-6">
        <div className="animate-spin mb-8">
          <GloveIcon className="w-24 h-24 text-lime-400" />
        </div>
        <h2 className="text-2xl font-bold text-white mb-2">Finding Your Driver</h2>
        <p className="text-gray-400 text-center mb-8">This usually takes a few seconds</p>
        
        <div className="w-full max-w-sm">
          <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
            <div className="h-full bg-lime-400 rounded-full animate-pulse" style={{width: '60%'}}></div>
          </div>
        </div>

        <button
          onClick={() => { setRideStatus('arriving'); setEta(5); }}
          className="mt-12 px-8 py-3 bg-gray-900 text-white rounded-xl border border-gray-800"
        >
          Cancel Request
        </button>
      </div>
    );
  }

  if (rideStatus === 'arriving') {
    return (
      <div className="h-screen bg-black flex flex-col">
        <div className="flex-1 bg-gray-900 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900">
            <div className="absolute top-1/3 left-1/2 transform -translate-x-1/2">
              <MapPin className="w-12 h-12 text-lime-400 animate-bounce" />
            </div>
            <div className="absolute top-2/3 left-1/3">
              <Navigation className="w-8 h-8 text-blue-400 animate-pulse" />
            </div>
          </div>
          
          <div className="absolute top-6 left-6 right-6">
            <div className="bg-lime-400 text-black px-6 py-3 rounded-full font-bold text-center shadow-lg">
              Driver arriving in {eta} min
            </div>
          </div>
        </div>

        <div className="bg-gray-900 rounded-t-3xl p-6 border-t border-gray-800">
          <div className="w-12 h-1 bg-gray-700 rounded-full mx-auto mb-6"></div>
          
          <div className="flex items-center mb-6">
            <div className="w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center mr-4">
              <User className="w-8 h-8 text-lime-400" />
            </div>
            <div className="flex-1">
              <h3 className="text-white font-bold text-lg">John Kamau</h3>
              <div className="flex items-center text-gray-400 text-sm">
                <Star className="w-4 h-4 text-yellow-400 mr-1" />
                <span>4.9 - 127 rides</span>
              </div>
            </div>
            <button className="w-12 h-12 bg-lime-400 rounded-full flex items-center justify-center">
              <Phone className="w-5 h-5 text-black" />
            </button>
          </div>

          <div className="bg-black rounded-xl p-4 mb-4">
            <div className="flex justify-between items-center mb-2">
              <span className="text-gray-400">Vehicle</span>
              <span className="text-white font-semibold">TVS Apache</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-400">Plate Number</span>
              <span className="text-white font-semibold">KCB 456A</span>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => setRideStatus('inProgress')}
              className="flex-1 bg-lime-400 text-black py-4 rounded-xl font-semibold"
            >
              Start Ride
            </button>
            <button className="w-14 bg-red-500 text-white rounded-xl flex items-center justify-center">
              <Shield className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (rideStatus === 'inProgress') {
    return (
      <div className="h-screen bg-black flex flex-col">
        <div className="flex-1 bg-gray-900 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900">
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <Navigation className="w-16 h-16 text-lime-400 animate-pulse" />
            </div>
          </div>
          
          <div className="absolute top-6 inset-x-6">
            <div className="bg-lime-400 text-black px-6 py-4 rounded-2xl shadow-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold mb-1">Ride in Progress</p>
                  <p className="text-2xl font-bold">4.2 km remaining</p>
                </div>
                <Clock className="w-8 h-8" />
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gray-900 rounded-t-3xl p-6 border-t border-gray-800">
          <div className="w-12 h-1 bg-gray-700 rounded-full mx-auto mb-6"></div>
          
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-gray-400 text-sm">Destination</p>
              <p className="text-white font-semibold text-lg">Westlands Mall</p>
            </div>
            <div className="text-right">
              <p className="text-gray-400 text-sm">ETA</p>
              <p className="text-lime-400 font-bold text-lg">12 min</p>
            </div>
          </div>

          <div className="flex gap-3">
            <button className="flex-1 bg-gray-800 text-white py-4 rounded-xl flex items-center justify-center gap-2">
              <Phone className="w-5 h-5" />
              Call Driver
            </button>
            <button
              onClick={() => setRideStatus('completed')}
              className="flex-1 bg-lime-400 text-black py-4 rounded-xl font-semibold"
            >
              End Ride
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (rideStatus === 'completed') {
    return (
      <div className="h-screen bg-black flex flex-col items-center justify-center px-6">
        <div className="mb-8">
          <CheckCircle className="w-24 h-24 text-lime-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white text-center mb-2">Ride Completed</h2>
          <p className="text-gray-400 text-center">How was your experience?</p>
        </div>

        <div className="w-full max-w-sm bg-gray-900 rounded-2xl p-6 mb-6">
          <div className="flex items-center mb-6">
            <div className="w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center mr-4">
              <User className="w-8 h-8 text-lime-400" />
            </div>
            <div>
              <h3 className="text-white font-bold">John Kamau</h3>
              <p className="text-gray-400 text-sm">Your Driver</p>
            </div>
          </div>

          <div className="mb-6">
            <p className="text-white font-semibold mb-3 text-center">Rate your driver</p>
            <div className="flex justify-center gap-2">
              {[1, 2, 3, 4, 5].map(star => (
                <button
                  key={star}
                  onClick={() => setRating(star)}
                  className="transition-transform hover:scale-110"
                >
                  <Star
                    className={`w-10 h-10 ${star <= rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-700'}`}
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="border-t border-gray-800 pt-4">
            <div className="flex justify-between mb-2">
              <span className="text-gray-400">Total Fare</span>
              <span className="text-white font-semibold">KSh 220</span>
            </div>
            <div className="flex justify-between mb-2">
              <span className="text-gray-400">Payment Method</span>
              <span className="text-white">{selectedPayment === 'mpesa' ? 'M-Pesa' : selectedPayment === 'card' ? 'Card' : 'Cash'}</span>
            </div>
            <div className="flex justify-between text-lime-400 font-bold pt-2 border-t border-gray-800">
              <span>Status</span>
              <span>Paid</span>
            </div>
          </div>
        </div>

        <button
          onClick={() => { setRideStatus('idle'); setRating(0); setScreen('riderHome'); }}
          className="w-full max-w-sm bg-lime-400 text-black py-4 rounded-xl font-semibold text-lg shadow-lg shadow-lime-400/20"
        >
          Done
        </button>
      </div>
    );
  }

  return (
    <div className="h-screen bg-black flex flex-col">
      <div className="p-6 bg-gray-900 border-b border-gray-800">
        <div className="flex items-center justify-between mb-4">
          <button onClick={() => setShowMenu(!showMenu)}>
            <Menu className="w-6 h-6 text-white" />
          </button>
          <GloveIcon className="w-8 h-8 text-lime-400" />
          <div className="w-6"></div>
        </div>
        
        <div className="bg-lime-400 text-black rounded-2xl p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold mb-1">Today Earnings</p>
              <p className="text-3xl font-bold">KSh 3,450</p>
            </div>
            <TrendingUp className="w-10 h-10" />
          </div>
        </div>
      </div>

      {showMenu && (
        <div className="fixed inset-0 z-50 bg-black/80" onClick={() => setShowMenu(false)}>
          <div className="w-80 h-full bg-gray-900 p-6" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-white text-xl font-bold">Menu</h2>
              <button onClick={() => setShowMenu(false)} className="text-gray-400">
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="space-y-4">
              <button className="w-full flex items-center text-white py-3 px-4 rounded-lg hover:bg-gray-800">
                <User className="w-5 h-5 mr-3" />
                <span>Profile</span>
                  </button>
              <button className="w-full flex items-center text-white py-3 px-4 rounded-lg hover:bg-gray-800">
                <History className="w-5 h-5 mr-3" />
                <span>Earnings History</span>
              </button>
              <button className="w-full flex items-center text-white py-3 px-4 rounded-lg hover:bg-gray-800">
                <Settings className="w-5 h-5 mr-3" />
                <span>Settings</span>
              </button>
              <button className="w-full flex items-center text-white py-3 px-4 rounded-lg hover:bg-gray-800">
                <HelpCircle className="w-5 h-5 mr-3" />
                <span>Help and Support</span>
              </button>
              <button 
                onClick={() => setScreen('welcome')}
                className="w-full flex items-center text-red-400 py-3 px-4 rounded-lg hover:bg-gray-800 mt-8"
              >
                <LogOut className="w-5 h-5 mr-3" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-3 gap-4 p-6">
        <div className="bg-gray-900 rounded-xl p-4 text-center border border-gray-800">
          <p className="text-2xl font-bold text-lime-400 mb-1">12</p>
          <p className="text-gray-400 text-xs">Rides Today</p>
        </div>
        <div className="bg-gray-900 rounded-xl p-4 text-center border border-gray-800">
          <p className="text-2xl font-bold text-white mb-1">4.9</p>
          <p className="text-gray-400 text-xs">Rating</p>
        </div>
        <div className="bg-gray-900 rounded-xl p-4 text-center border border-gray-800">
          <p className="text-2xl font-bold text-white mb-1">127</p>
          <p className="text-gray-400 text-xs">Total Rides</p>
        </div>
      </div>

      <div className="flex-1 px-6 overflow-auto pb-6">
        <h3 className="text-white font-bold mb-4">Available Rides</h3>
        
        <div className="space-y-4">
          <div className="bg-gray-900 rounded-xl p-4 border border-gray-800">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center">
                <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center mr-3">
                  <User className="w-5 h-5 text-lime-400" />
                </div>
                <div>
                  <p className="text-white font-semibold">Sarah Wanjiru</p>
                  <div className="flex items-center text-gray-400 text-xs">
                    <Star className="w-3 h-3 text-yellow-400 mr-1" />
                    <span>4.8</span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <p className="text-lime-400 font-bold text-lg">KSh 180</p>
                <p className="text-gray-400 text-xs">2.5 km away</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button className="flex-1 bg-lime-400 text-black py-3 rounded-lg font-semibold">Accept</button>
              <button className="flex-1 bg-gray-800 text-white py-3 rounded-lg font-semibold">Decline</button>
            </div>
          </div>

          <div className="bg-gray-900 rounded-xl p-4 border border-gray-800">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center">
                <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center mr-3">
                  <User className="w-5 h-5 text-lime-400" />
                </div>
                <div>
                  <p className="text-white font-semibold">Peter Omondi</p>
                  <div className="flex items-center text-gray-400 text-xs">
                    <Star className="w-3 h-3 text-yellow-400 mr-1" />
                    <span>5.0</span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <p className="text-lime-400 font-bold text-lg">KSh 320</p>
                <p className="text-gray-400 text-xs">4.1 km away</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button className="flex-1 bg-lime-400 text-black py-3 rounded-lg font-semibold">Accept</button>
              <button className="flex-1 bg-gray-800 text-white py-3 rounded-lg font-semibold">Decline</button>
            </div>
          </div>

          <div className="bg-gray-900 rounded-xl p-4 border border-gray-800">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center">
                <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center mr-3">
                  <User className="w-5 h-5 text-lime-400" />
                </div>
                <div>
                  <p className="text-white font-semibold">Jane Muthoni</p>
                  <div className="flex items-center text-gray-400 text-xs">
                    <Star className="w-3 h-3 text-yellow-400 mr-1" />
                    <span>4.6</span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <p className="text-lime-400 font-bold text-lg">KSh 150</p>
                <p className="text-gray-400 text-xs">1.8 km away</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button className="flex-1 bg-lime-400 text-black py-3 rounded-lg font-semibold">Accept</button>
              <button className="flex-1 bg-gray-800 text-white py-3 rounded-lg font-semibold">Decline</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}