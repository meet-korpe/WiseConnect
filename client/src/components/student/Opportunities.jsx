import React from 'react';
import { Link } from 'react-router-dom';
import Sidebar from '../dashboards/Sidebar';

const Opportunities = () => {
  return (
    <Sidebar role="student">
      <div className="flex-1 bg-gray-50 min-h-screen">
        <div className="max-w-6xl mx-auto p-6">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900">Internships</h1>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <h5 className="text-xl font-semibold text-gray-900 mb-2">
                Software Engineering Intern
              </h5>
              <p className="text-gray-600 mb-4">
                TechCorp • Remote
              </p>
              <p className="text-gray-700 mb-6">
                Join our team for a summer internship focused on full-stack development.
              </p>

              <div className="flex items-center justify-between">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold text-white bg-blue-500">
                  Internship
                </span>
                <button className="px-4 py-2 bg-green-500 text-white text-sm rounded hover:bg-green-600 transition-colors">
                  Apply
                </button>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <h5 className="text-xl font-semibold text-gray-900 mb-2">
                Data Science Research Assistant
              </h5>
              <p className="text-gray-600 mb-4">
                University Research Lab • On-Campus
              </p>
              <p className="text-gray-700 mb-6">
                Assist with machine learning research projects in healthcare applications.
              </p>

              <div className="flex items-center justify-between">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold text-white bg-green-600">
                  Research
                </span>
                <button className="px-4 py-2 bg-green-500 text-white text-sm rounded hover:bg-green-600 transition-colors">
                  Apply
                </button>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <h5 className="text-xl font-semibold text-gray-900 mb-2">
                Marketing Intern
              </h5>
              <p className="text-gray-600 mb-4">
                StartupXYZ • Hybrid
              </p>
              <p className="text-gray-700 mb-6">
                Help develop marketing campaigns and analyze social media engagement.
              </p>

              <div className="flex items-center justify-between">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold text-white bg-purple-500">
                  Marketing
                </span>
                <button className="px-4 py-2 bg-green-500 text-white text-sm rounded hover:bg-green-600 transition-colors">
                  Apply
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Sidebar>
  );
};

export default Opportunities;