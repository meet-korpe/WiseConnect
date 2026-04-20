import React from 'react';
import { GraduationCap, Mail, Phone, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8 mb-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center mb-4">
              <GraduationCap className="h-8 w-8 mr-2" />
              <span className="font-bold text-xl font-serif text-white">WiseConnect</span>
            </div>
            <p className="text-gray-400 mb-4">
              Connecting students with alumni to build stronger professional networks and career opportunities.
            </p>
          </div>

          {/* Platform Links */}
          <div>
            <h6 className="font-semibold text-white mb-3">Platform</h6>
            <ul className="space-y-2">
              <li><a href="#features" className="hover:text-white transition-colors">Features</a></li>
              <li><a href="#forums" className="hover:text-white transition-colors">Forums</a></li>
              <li><a href="#user-types" className="hover:text-white transition-colors">User Types</a></li>
            </ul>
          </div>

          {/* Login Links */}
          <div>
            <h6 className="font-semibold text-white mb-3">Login</h6>
            <ul className="space-y-2">
              <li><a href="#student-login" className="hover:text-white transition-colors">Student</a></li>
              <li><a href="#alumni-login" className="hover:text-white transition-colors">Alumni</a></li>
              <li><a href="#faculty-login" className="hover:text-white transition-colors">Faculty</a></li>
              <li><a href="#admin-login" className="hover:text-white transition-colors">Admin</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h6 className="font-semibold text-white mb-3">Contact</h6>
            <div className="space-y-2 mb-4">
              <p className="flex items-center">
                <Mail className="h-4 w-4 mr-2" />
                support@wiseconnect.edu
              </p>
              <p className="flex items-center">
                <Phone className="h-4 w-4 mr-2" />
                +1 (555) 123-4567
              </p>
            </div>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-white transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-white transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-white transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-white transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <hr className="border-gray-700 my-8" />

        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 mb-4 md:mb-0">
            &copy; 2024 WiseConnect. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <a href="#" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;