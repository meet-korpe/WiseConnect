import React from 'react';
import { Link } from 'react-router-dom';

const CTASection = () => {
  return (
    <section className="py-16 bg-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 font-serif">Ready to Connect?</h2>
        <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
          Join thousands of students and alumni who are already building meaningful professional relationships.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link 
            to="/student-login"
            className="bg-white text-gray-800 px-8 py-4 rounded-lg font-medium hover:bg-gray-100 transition-colors text-center"
          >
            Start as Student
          </Link>
          <Link 
            to="/alumni-login"
            className="border-2 border-white text-white px-8 py-4 rounded-lg font-medium hover:bg-white hover:text-gray-800 transition-colors text-center"
          >
            Join as Alumni
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CTASection;