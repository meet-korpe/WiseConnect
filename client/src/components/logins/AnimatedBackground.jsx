import React from 'react';
import { GraduationCap, Briefcase, UserCheck, Settings } from 'lucide-react';

const AnimatedBackground = ({ userType }) => {
  const getThemeColors = () => {
    switch (userType) {
      case 'student':
        return {
          primary: 'bg-emerald-500',
          secondary: 'bg-emerald-300',
          accent: 'bg-emerald-200'
        };
      case 'alumni':
        return {
          primary: 'bg-amber-500',
          secondary: 'bg-amber-300',
          accent: 'bg-amber-200'
        };
      case 'faculty':
        return {
          primary: 'bg-blue-500',
          secondary: 'bg-blue-300',
          accent: 'bg-blue-200'
        };
      case 'admin':
        return {
          primary: 'bg-red-500',
          secondary: 'bg-red-300',
          accent: 'bg-red-200'
        };
      default:
        return {
          primary: 'bg-gray-500',
          secondary: 'bg-gray-300',
          accent: 'bg-gray-200'
        };
    }
  };

  const colors = getThemeColors();

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {/* Floating Circles */}
      <div className={`absolute top-10 left-10 w-20 h-20 ${colors.primary} rounded-full opacity-20 animate-bounce`} style={{ animationDelay: '0s', animationDuration: '3s' }}></div>
      <div className={`absolute top-32 right-20 w-16 h-16 ${colors.secondary} rounded-full opacity-30 animate-bounce`} style={{ animationDelay: '1s', animationDuration: '4s' }}></div>
      <div className={`absolute bottom-20 left-20 w-24 h-24 ${colors.accent} rounded-full opacity-25 animate-bounce`} style={{ animationDelay: '2s', animationDuration: '5s' }}></div>
      <div className={`absolute bottom-32 right-10 w-12 h-12 ${colors.primary} rounded-full opacity-20 animate-bounce`} style={{ animationDelay: '0.5s', animationDuration: '3.5s' }}></div>
      <div className={`absolute top-1/2 left-5 w-8 h-8 ${colors.secondary} rounded-full opacity-30 animate-bounce`} style={{ animationDelay: '1.5s', animationDuration: '4.5s' }}></div>
      <div className={`absolute top-1/4 right-5 w-14 h-14 ${colors.accent} rounded-full opacity-25 animate-bounce`} style={{ animationDelay: '2.5s', animationDuration: '6s' }}></div>

      {/* Floating Geometric Shapes */}
      <div className={`absolute top-16 left-1/3 w-6 h-6 ${colors.primary} opacity-20 animate-spin`} style={{ animationDuration: '8s' }}></div>
      <div className={`absolute bottom-16 right-1/3 w-8 h-8 ${colors.secondary} opacity-25 animate-spin`} style={{ animationDuration: '10s', animationDirection: 'reverse' }}></div>
      <div className={`absolute top-1/3 right-1/4 w-4 h-4 ${colors.accent} opacity-30 animate-spin`} style={{ animationDuration: '12s' }}></div>

      {/* Gradient Orbs */}
      <div className="absolute top-0 left-0 w-96 h-96 opacity-10">
        <div className={`w-full h-full ${colors.primary} rounded-full blur-3xl animate-pulse`} style={{ animationDuration: '4s' }}></div>
      </div>
      <div className="absolute bottom-0 right-0 w-80 h-80 opacity-10">
        <div className={`w-full h-full ${colors.secondary} rounded-full blur-3xl animate-pulse`} style={{ animationDuration: '6s', animationDelay: '2s' }}></div>
      </div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 opacity-5">
        <div className={`w-full h-full ${colors.accent} rounded-full blur-3xl animate-pulse`} style={{ animationDuration: '8s', animationDelay: '1s' }}></div>
      </div>

      {/* Animated Lines */}
      <svg className="absolute inset-0 w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id={`gradient-${userType}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" className={colors.primary.replace('bg-', 'stop-')} />
            <stop offset="100%" className={colors.secondary.replace('bg-', 'stop-')} />
          </linearGradient>
        </defs>
        <path
          d="M0,100 Q150,50 300,100 T600,100"
          stroke={`url(#gradient-${userType})`}
          strokeWidth="2"
          fill="none"
          className="animate-pulse"
        />
        <path
          d="M100,200 Q250,150 400,200 T700,200"
          stroke={`url(#gradient-${userType})`}
          strokeWidth="1.5"
          fill="none"
          className="animate-pulse"
          style={{ animationDelay: '1s' }}
        />
        <path
          d="M-100,300 Q50,250 200,300 T500,300"
          stroke={`url(#gradient-${userType})`}
          strokeWidth="1"
          fill="none"
          className="animate-pulse"
          style={{ animationDelay: '2s' }}
        />
      </svg>

      {/* Floating Icons */}
      <div className="absolute top-20 right-32 opacity-10 animate-float">
        <GraduationCap className="w-8 h-8 text-gray-600" />
      </div>
      <div className="absolute bottom-24 left-32 opacity-10 animate-float" style={{ animationDelay: '2s' }}>
        <Briefcase className="w-6 h-6 text-gray-600" />
      </div>
      <div className="absolute top-1/3 left-16 opacity-10 animate-float" style={{ animationDelay: '4s' }}>
        <UserCheck className="w-7 h-7 text-gray-600" />
      </div>
      <div className="absolute bottom-1/3 right-16 opacity-10 animate-float" style={{ animationDelay: '6s' }}>
        <Settings className="w-5 h-5 text-gray-600" />
      </div>
    </div>
  );
};

// Add custom CSS for floating animation
const style = document.createElement('style');
style.textContent = `
  @keyframes float {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-20px); }
  }
  
  .animate-float {
    animation: float 6s ease-in-out infinite;
  }
`;
if (!document.head.querySelector('style[data-float-animation]')) {
  style.setAttribute('data-float-animation', 'true');
  document.head.appendChild(style);
}

export default AnimatedBackground;