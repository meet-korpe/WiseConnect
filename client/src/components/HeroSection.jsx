import React from 'react';
import { Link } from 'react-router-dom';

const HeroSection = () => {
  return (
    <section className="pt-16    pb-16 bg-gradient-to-br from-slate-50 to-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center min-h-[60vh] py-12">
          <div className="lg:w-1/2 mb-12 lg:mb-0">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 font-serif">
              Connect. Learn. <span className="text-gray-800">Grow Together.</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              WiseConnect bridges the gap between students and alumni, fostering meaningful relationships
              that drive career success and lifelong learning.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                to="/student-login"
                className="bg-gray-800 text-white px-8 py-4 rounded-lg font-medium hover:bg-gray-700 transition-colors text-center"
              >
                Get Started as Student
              </Link>
              <Link 
                to="/alumni-login"
                className="border-2 border-gray-800 text-gray-800 px-8 py-4 rounded-lg font-medium hover:bg-gray-800 hover:text-white transition-colors text-center"
              >
                Join as Alumni
              </Link>
            </div>
          </div>
          <div className="lg:w-1/2 lg:pl-12">
            <div className="relative">
              <div className="absolute -top-5 -left-5 -right-5 -bottom-5 bg-purple-500/10 rounded-2xl"></div>
              <img
                src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg"
                alt="Professional Networking"
                className="w-full rounded-2xl shadow-2xl relative z-10"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection; 