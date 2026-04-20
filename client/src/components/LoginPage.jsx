import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, Briefcase, UserCheck, Settings, Eye, EyeOff, ArrowLeft } from 'lucide-react';

// Animated Background Component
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

const LoginPage = ({ userType }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    adminKey: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showAdminKey, setShowAdminKey] = useState(false);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(`${userType} login attempt:`, formData);
    // Handle login logic here
  };

  const getThemeConfig = () => {
    switch (userType) {
      case 'student':
        return {
          icon: GraduationCap,
          title: 'Student Login',
          subtitle: 'Access your student portal',
          bgColor: 'bg-emerald-500',
          buttonColor: 'bg-emerald-500 hover:bg-emerald-600',
          borderColor: 'border-emerald-500',
          textColor: 'text-emerald-500'
        };
      case 'alumni':
        return {
          icon: Briefcase,
          title: 'Alumni Login',
          subtitle: 'Connect with your alma mater',
          bgColor: 'bg-amber-500',
          buttonColor: 'bg-amber-500 hover:bg-amber-600',
          borderColor: 'border-amber-500',
          textColor: 'text-amber-500'
        };
      case 'faculty':
        return {
          icon: UserCheck,
          title: 'Faculty Coordinator Login',
          subtitle: 'Manage and coordinate activities',
          bgColor: 'bg-blue-500',
          buttonColor: 'bg-blue-500 hover:bg-blue-600',
          borderColor: 'border-blue-500',
          textColor: 'text-blue-500'
        };
      case 'admin':
        return {
          icon: Settings,
          title: 'Admin Login',
          subtitle: 'System administration portal',
          bgColor: 'bg-red-500',
          buttonColor: 'bg-red-500 hover:bg-red-600',
          borderColor: 'border-red-500',
          textColor: 'text-red-500'
        };
      default:
        return {
          icon: GraduationCap,
          title: 'Login',
          subtitle: 'Access your account',
          bgColor: 'bg-gray-500',
          buttonColor: 'bg-gray-500 hover:bg-gray-600',
          borderColor: 'border-gray-500',
          textColor: 'text-gray-500'
        };
    }
  };

  const theme = getThemeConfig();
  const IconComponent = theme.icon;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-200 flex items-center justify-center p-4">
      {/* Animated Background */}
      <AnimatedBackground userType={userType} />
      
      <div className="w-full max-w-md">
        {/* Back Button */}
        <Link
          to="/"
          className="mb-6 flex items-center text-gray-600 hover:text-gray-800 transition-colors"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Home
        </Link>

        {/* Login Card */}
        <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl p-8 relative z-10">
          {/* Header */}
          <div className="text-center mb-8">
            <div className={`w-20 h-20 ${theme.bgColor} rounded-full flex items-center justify-center mx-auto mb-4`}>
              <IconComponent className="h-10 w-10 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">{theme.title}</h1>
            <p className="text-gray-600">{theme.subtitle}</p>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email/Username Field */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Email or Username
              </label>
              <input
                type="text"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-opacity-50 focus:border-transparent transition-all"
                style={{ focusRingColor: theme.bgColor.replace('bg-', '') }}
                placeholder="Enter your email or username"
                required
              />
            </div>

            {/* Password Field */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-opacity-50 focus:border-transparent transition-all"
                  placeholder="Enter your password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            {/* Admin Key Field (only for admin) */}
            {userType === 'admin' && (
              <div>
                <label htmlFor="adminKey" className="block text-sm font-medium text-gray-700 mb-2">
                  Admin Key
                </label>
                <div className="relative">
                  <input
                    type={showAdminKey ? 'text' : 'password'}
                    id="adminKey"
                    name="adminKey"
                    value={formData.adminKey}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:ring-opacity-50 focus:border-transparent transition-all"
                    placeholder="Enter admin key"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowAdminKey(!showAdminKey)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                  >
                    {showAdminKey ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  Admin key is required for administrative access
                </p>
              </div>
            )}

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  className={`rounded border-gray-300 ${theme.textColor} focus:ring-2 focus:ring-opacity-50`}
                />
                <span className="ml-2 text-sm text-gray-600">Remember me</span>
              </label>
              <a href="#" className={`text-sm ${theme.textColor} hover:underline`}>
                Forgot password?
              </a>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className={`w-full ${theme.buttonColor} text-white py-3 px-4 rounded-lg font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-opacity-50`}
            >
              Sign In
            </button>

            {/* Divider */}
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">Or continue with</span>
              </div>
            </div>

            {/* Social Login Buttons */}
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                className="flex items-center justify-center px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                Google
              </button>
              <button
                type="button"
                className="flex items-center justify-center px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <svg className="w-5 h-5 mr-2" fill="#1877F2" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
                Facebook
              </button>
            </div>

            {/* Sign Up Link */}
            {userType !== 'admin' && (
              <div className="text-center">
                <p className="text-sm text-gray-600">
                  Don't have an account?{' '}
                  <a href="#" className={`${theme.textColor} hover:underline font-medium`}>
                    Sign up here
                  </a>
                </p>
              </div>
            )}
          </form>
        </div>

        {/* Additional Info */}
        <div className="text-center mt-6 relative z-10">
          <p className="text-xs text-gray-500">
            By signing in, you agree to our{' '}
            <a href="#" className="hover:underline">Terms of Service</a> and{' '}
            <a href="#" className="hover:underline">Privacy Policy</a>
          </p>
        </div>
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

export default LoginPage;