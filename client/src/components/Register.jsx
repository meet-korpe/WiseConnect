import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { GraduationCap, Facebook, Globe, Linkedin } from "lucide-react";
import "../styles/WiseConnect.css";

export default function Register() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("student");
  const [formData, setFormData] = useState({});
  const [errors, setErrors] = useState({});

  useEffect(() => {
    // Add register-page class to body when component mounts
    document.body.classList.add('register-page');
    
    // Remove register-page class when component unmounts
    return () => {
      document.body.classList.remove('register-page');
    };
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const renderForm = () => {
    switch (activeTab) {
      case "student":
        return (
          <>
            <div className="register-form-group">
              <label className="register-label">Full Name</label>
              <input
                type="text"
                name="fullName"
                placeholder="Enter your name"
                value={formData.fullName || ""}
                onChange={handleInputChange}
                className="register-input"
              />
            </div>
            <div className="register-form-group">
              <label className="register-label">Roll Number</label>
              <input
                type="text"
                name="rollNumber"
                placeholder="Enter roll number"
                value={formData.rollNumber || ""}
                onChange={handleInputChange}
                className="register-input"
              />
            </div>
            <div className="register-form-group">
              <label className="register-label">Email</label>
              <input
                type="email"
                name="email"
                placeholder="student@university.edu"
                value={formData.email || ""}
                onChange={handleInputChange}
                className="register-input"
              />
            </div>
            <div className="register-form-group">
              <label className="register-label">Phone</label>
              <input
                type="tel"
                name="phone"
                placeholder="+91-XXXXXXXXXX"
                value={formData.phone || ""}
                onChange={handleInputChange}
                className="register-input"
              />
            </div>
            <div className="register-form-group">
              <label className="register-label">Year of Passing</label>
              <input
                type="number"
                name="yearOfPassing"
                placeholder="2026"
                value={formData.yearOfPassing || ""}
                onChange={handleInputChange}
                className="register-input"
              />
            </div>
          </>
        );

      case "faculty":
        return (
          <>
            <div className="register-form-group">
              <label className="register-label">Full Name</label>
              <input
                type="text"
                name="fullName"
                placeholder="Enter your name"
                value={formData.fullName || ""}
                onChange={handleInputChange}
                className="register-input"
              />
            </div>
            <div className="register-form-group">
              <label className="register-label">Faculty ID</label>
              <input
                type="text"
                name="facultyId"
                placeholder="FAC12345"
                value={formData.facultyId || ""}
                onChange={handleInputChange}
                className="register-input"
              />
            </div>
            <div className="register-form-group">
              <label className="register-label">Email</label>
              <input
                type="email"
                name="email"
                placeholder="faculty@university.edu"
                value={formData.email || ""}
                onChange={handleInputChange}
                className="register-input"
              />
            </div>
            <div className="register-form-group">
              <label className="register-label">Phone</label>
              <input
                type="tel"
                name="phone"
                placeholder="+91-XXXXXXXXXX"
                value={formData.phone || ""}
                onChange={handleInputChange}
                className="register-input"
              />
            </div>
          </>
        );

      case "alumni":
        return (
          <>
            <div className="register-form-group">
              <label className="register-label">Full Name</label>
              <input
                type="text"
                name="fullName"
                placeholder="Enter your name"
                value={formData.fullName || ""}
                onChange={handleInputChange}
                className="register-input"
              />
            </div>
            <div className="register-form-group">
              <label className="register-label">Email</label>
              <input
                type="email"
                name="email"
                placeholder="alumni@domain.com"
                value={formData.email || ""}
                onChange={handleInputChange}
                className="register-input"
              />
            </div>
            <div className="register-form-group">
              <label className="register-label">Phone</label>
              <input
                type="tel"
                name="phone"
                placeholder="+91-XXXXXXXXXX"
                value={formData.phone || ""}
                onChange={handleInputChange}
                className="register-input"
              />
            </div>
            <div className="register-form-group">
              <label className="register-label">Company</label>
              <input
                type="text"
                name="company"
                placeholder="Your company name"
                value={formData.company || ""}
                onChange={handleInputChange}
                className="register-input"
              />
            </div>
            <div className="register-form-group">
              <label className="register-label">Position</label>
              <input
                type="text"
                name="position"
                placeholder="Software Engineer"
                value={formData.position || ""}
                onChange={handleInputChange}
                className="register-input"
              />
            </div>
            <div className="register-form-group">
              <label className="register-label">Year of Passing</label>
              <input
                type="number"
                name="yearOfPassing"
                placeholder="2018"
                value={formData.yearOfPassing || ""}
                onChange={handleInputChange}
                className="register-input"
              />
            </div>
          </>
        );

      default:
        return null;
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would typically send the data to your API
    console.log('Registration data:', { userType: activeTab, ...formData });
    alert(`${activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} registration successful! Redirecting to login...`);
    
    // Navigate to the appropriate login page based on user type
    navigate(`/${activeTab}-login`);
  };

  return (
    <div className="register-container">
      <div className="register-card">
        {/* Left Section */}
        <div className="register-left-section">
          <div className="register-logo">
            <GraduationCap size={40} color="#4f46e5" />
          </div>
          <h1>Join Us!</h1>
          <p>
            Create your account to access resources, connect with peers, and
            explore tailored opportunities.
          </p>
        </div>

        {/* Right Section */}
        <div className="register-right-section">
          {/* Tabs */}
          <div className="register-tabs">
            {["student", "faculty", "alumni"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`register-tab ${activeTab === tab ? "active" : ""}`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          {/* Form */}
          <div className="register-form-container">
            <h2 className="register-form-title">
              {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Registration
            </h2>
            <form onSubmit={handleSubmit} className="register-form">
              {renderForm()}

              <div className="register-form-group">
                <label className="register-label">Password</label>
                <input
                  type="password"
                  name="password"
                  placeholder="Enter password"
                  value={formData.password || ""}
                  onChange={handleInputChange}
                  className="register-input"
                />
              </div>
              <div className="register-form-group">
                <label className="register-label">Confirm Password</label>
                <input
                  type="password"
                  name="confirmPassword"
                  placeholder="Confirm password"
                  value={formData.confirmPassword || ""}
                  onChange={handleInputChange}
                  className="register-input"
                />
              </div>

              <button type="submit" className="register-btn">
                Register as {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
              </button>
            </form>

            {/* Social Register */}
            <div className="register-social-divider">
              <hr className="register-hr" />
              <span className="register-divider-text">Or sign up with</span>
              <hr className="register-hr" />
            </div>
            <div className="register-social-buttons">
              <button className="register-social-btn register-facebook">
                <Facebook className="w-5 h-5" />
              </button>
              <button className="register-social-btn register-google">
                <Globe className="w-5 h-5" />
              </button>
              <button className="register-social-btn register-linkedin">
                <Linkedin className="w-5 h-5" />
              </button>
            </div>

            <p className="register-login-link">
              Already have an account?{" "}
              <Link to={`/${activeTab}-login`} className="register-link">
                Login here
              </Link>
              {" | "}
              <Link to="/" className="register-link">
                Back to Home
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
