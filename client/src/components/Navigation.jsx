import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { GraduationCap, Menu, X, ChevronDown } from "lucide-react";

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userType, setUserType] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("/check-session", {
      method: "GET",
      credentials: "include", // important for sending cookies
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.sessionData && data.sessionData.isAdmin && data.sessionData.userType === 'admin') {
          setIsAuthenticated(true);
          setUserType(data.sessionData.userType);
        } 
        else if(data.sessionData && data.sessionData.isFaculty && data.sessionData.userType === 'faculty') {
          setIsAuthenticated(true);
          setUserType(data.sessionData.userType);
        } 
        else if(data.sessionData && data.sessionData.isStudent && data.sessionData.userType === 'student') {
          setIsAuthenticated(true);
          setUserType(data.sessionData.userType);
        } 
        else if(data.sessionData && data.sessionData.isAlumni && data.sessionData.userType === 'alumni') {
          setIsAuthenticated(true);
          setUserType(data.sessionData.userType);
        }
        else {
          setIsAuthenticated(false);
          setUserType(null);
        }
      })
      .catch(() => {
        setIsAuthenticated(false);
        setUserType(null);
      });
  }, []);

  // ✅ Map user type to their dashboard route
  const getDashboardPath = () => {
    switch (userType) {
      case "admin":
        return "/admin-dashboard";
      case "student":
        return "/student-dashboard";
      case "faculty":
        return "/faculty-dashboard";
      case "alumni":
        return "/alumni-dashboard";
      default:
        return "/";
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-md shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <GraduationCap className="h-8 w-8 text-gray-800 mr-2" />
            <span className="font-bold text-xl text-gray-800 font-serif">
              WiseConnect
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="/" className="text-gray-600 hover:text-gray-800 transition-colors">
              Home
            </a>
            <a href="#features" className="text-gray-600 hover:text-gray-800 transition-colors">
              Features
            </a>
            <a href="#user-types" className="text-gray-600 hover:text-gray-800 transition-colors">
              User Types
            </a>

            {/* ✅ If authenticated → show Dashboard button */}
            {isAuthenticated ? (
              <button
                onClick={() => navigate(getDashboardPath())}
                className="bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition"
              >
                Go to Dashboard
              </button>
            ) : (
              // 🚪 Else show Login dropdown
              <div className="relative">
                <button
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="flex items-center text-gray-600 hover:text-gray-800 transition-colors"
                >
                  Login <ChevronDown className="ml-1 h-4 w-4" />
                </button>

                {isDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 z-10">
                    <Link
                      to="/student-login"
                      className="block px-4 py-2 text-gray-700 hover:bg-gray-50"
                    >
                      Student Login
                    </Link>
                    <Link
                      to="/alumni-login"
                      className="block px-4 py-2 text-gray-700 hover:bg-gray-50"
                    >
                      Alumni Login
                    </Link>
                    <Link
                      to="/faculty-login"
                      className="block px-4 py-2 text-gray-700 hover:bg-gray-50"
                    >
                      Faculty Coordinator Login
                    </Link>
                    <Link
                      to="/admin-login"
                      className="block px-4 py-2 text-gray-700 hover:bg-gray-50"
                    >
                      Admin Login
                    </Link>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-600 hover:text-gray-800"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-100">
            <div className="flex flex-col space-y-2">
              <a href="#features" className="text-gray-600 hover:text-gray-800 py-2">
                Features
              </a>
              <a href="#user-types" className="text-gray-600 hover:text-gray-800 py-2">
                User Types
              </a>
              <a href="#forums" className="text-gray-600 hover:text-gray-800 py-2">
                Forums
              </a>

              {/* ✅ Dashboard button for mobile */}
              {isAuthenticated ? (
                <button
                  onClick={() => navigate(getDashboardPath())}
                  className="mt-2 bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition"
                >
                  Go to Dashboard
                </button>
              ) : (
                <div className="border-t border-gray-100 pt-2 mt-2">
                  <Link to="/student-login" className="block text-gray-600 hover:text-gray-800 py-2">
                    Student Login
                  </Link>
                  <Link to="/alumni-login" className="block text-gray-600 hover:text-gray-800 py-2">
                    Alumni Login
                  </Link>
                  <Link to="/faculty-login" className="block text-gray-600 hover:text-gray-800 py-2">
                    Faculty Coordinator Login
                  </Link>
                  <Link to="/admin-login" className="block text-gray-600 hover:text-gray-800 py-2">
                    Admin Login
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
