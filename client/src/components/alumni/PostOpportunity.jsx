import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '../dashboards/ToastProvider';
import AlumniSidebar from './AlumniSidebar';
import AnimatedBackground from '../logins/AnimatedBackground';
import './styles/postOpportunity.css';
import apiFetch from '../../api';

// Icon components
const BackIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
  </svg>
);

const CalendarIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
  </svg>
);

export default function PostOpportunity() {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [formData, setFormData] = useState({
    positionTitle: '',
    company: '',
    locationType: '',
    cityState: '',
    duration: '',
    startDate: '',
    endDate: '',
    applicationDeadline: '',
    description: '',
    requirements: '',
    preferredSkills: '',
    compensationType: '',
    salaryRange: '',
    additionalBenefits: '',
    contactEmail: '',
    requiredDocuments: []
  });


  const [isSubmitting, setIsSubmitting] = useState(false);
  useEffect(() => {
    apiFetch('/check-session', {
      method: 'GET'
    })
      .then(res => res.json())
      .then(data => {
        if (data.sessionData && data.sessionData.isAlumni && data.sessionData.userType === 'alumni') {
          setIsAuthenticated(true);
        } else {
          navigate('/alumni-login');
        }
      })
      .catch((err) => {
        console.error('Error loading profile:', err);
        showToast('Failed to load profile', 'error');
        navigate('/alumni-login');
      })
      .finally(() => setLoading(false));
  }, [navigate, showToast]);

  if (loading) {
    return (
      <div className="page-content" style={{ display: 'flex', height: '100vh', alignItems: 'center', justifyContent: 'center' }}>
        <div>Loading profile...</div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }



  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleCheckboxChange = (document, checked) => {
    setFormData(prev => ({
      ...prev,
      requiredDocuments: checked
        ? [...prev.requiredDocuments, document]
        : prev.requiredDocuments.filter(doc => doc !== document)
    }));
  };

  // Helper: Convert "YYYY-MM-DD" → Date object at end of the day
  const toEndOfDay = (dateString) => {
    if (!dateString) return null;
    const d = new Date(dateString);
    d.setHours(23, 59, 59, 999);
    return d;
  };

  // Helper: Convert "YYYY-MM-DD" → Date object at start of the day (optional)
  const toStartOfDay = (dateString) => {
    if (!dateString) return null;
    const d = new Date(dateString);
    d.setHours(0, 0, 0, 0);
    return d;
  };


  const handleSubmit = async (action) => {
    setIsSubmitting(true);

    try {
      // Validate required fields
      const requiredFields = [
        'positionTitle', 'company', 'locationType', 'duration',
        'applicationDeadline', 'description'
      ];

      const missingFields = requiredFields.filter(field => !formData[field]);

      if (missingFields.length > 0) {
        showToast('Please fill in all required fields', 'error');
        setIsSubmitting(false);
        return;
      }



      // Prepare payload - include status (draft or posted)
      const payload = {
        ...formData,
        startDate: toStartOfDay(formData.startDate),
        endDate: toEndOfDay(formData.endDate),
        applicationDeadline: toEndOfDay(formData.applicationDeadline),
        status: action === 'draft' ? 'draft' : 'posted',
        compensationType: formData.compensationType || undefined,
      };


      // Send data to backend API
      const response = await fetch('/alumni/create-internships', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        credentials: 'include', // if your backend uses cookies/session authentication
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to save internship');
      }

      showToast(
        action === 'draft'
          ? 'Internship saved as posted successfully!'
          : 'Internship posted successfully!',
        'success'
      );

      navigate('/alumni/opportunities');

    } catch (error) {
      showToast(error.message || 'Failed to save internship. Please try again.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };


  const handleCancel = () => {
    navigate('/alumni/opportunities');
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Left Sidebar */}
      <AlumniSidebar />
      <AnimatedBackground userType="alumni" />

      {/* Main Content */}
      <div className="flex-1 bg-white">
        {/* Header */}
        <div className="bg-white px-8 py-4 form-part">
          <h1 className="text-3xl font-bold text-gray-900">Post New Opportunity</h1>
          <button
            onClick={handleCancel}
            className="flex items-center text-gray-600 hover:text-gray-800 mb-2 transition-colors"
          >
            <BackIcon className="w-4 h-4 mr-2" />
            Back to My Internships
          </button>
        </div>

        {/* Form Content */}
        <div className="p-8 max-w-4xl mx-auto">
          <form className="space-y-8">
            {/* Basic Information */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Basic Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Position Title *
                  </label>
                  <input
                    type="text"
                    value={formData.positionTitle}
                    onChange={(e) => handleInputChange('positionTitle', e.target.value)}
                    placeholder="e.g., Software Engineering Intern"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Company/Organization *
                  </label>
                  <input
                    type="text"
                    value={formData.company}
                    onChange={(e) => handleInputChange('company', e.target.value)}
                    placeholder="e.g., Google"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Location *
                  </label>
                  <select
                    value={formData.locationType}
                    onChange={(e) => handleInputChange('locationType', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  >
                    <option value="">Select location type</option>
                    <option value="remote">Remote</option>
                    <option value="hybrid">Hybrid</option>
                    <option value="onsite">On-site</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    City/State
                  </label>
                  <input
                    type="text"
                    value={formData.cityState}
                    onChange={(e) => handleInputChange('cityState', e.target.value)}
                    placeholder="e.g., Mountain View, CA"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>

            {/* Duration & Timeline */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Duration & Timeline</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Duration *
                  </label>
                  <select
                    value={formData.duration}
                    onChange={(e) => handleInputChange('duration', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  >
                    <option value="">Select duration</option>
                    <option value="1-month">1 Month</option>
                    <option value="2-months">2 Months</option>
                    <option value="3-months">3 Months</option>
                    <option value="6-months">6 Months</option>
                    <option value="1-year">1 Year</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Start Date
                  </label>
                  <div className="relative">
                    <input
                      type="date"
                      value={formData.startDate}
                      onChange={(e) => handleInputChange('startDate', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                    />
                    <CalendarIcon className="absolute right-3 top-2.5 w-5 h-5 text-gray-400 pointer-events-none" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    End Date
                  </label>
                  <div className="relative">
                    <input
                      type="date"
                      value={formData.endDate}
                      onChange={(e) => handleInputChange('endDate', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                    />
                    <CalendarIcon className="absolute right-3 top-2.5 w-5 h-5 text-gray-400 pointer-events-none" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Application Deadline *
                  </label>
                  <div className="relative">
                    <input
                      type="date"
                      value={formData.applicationDeadline}
                      onChange={(e) => handleInputChange('applicationDeadline', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                    />
                    <CalendarIcon className="absolute right-3 top-2.5 w-5 h-5 text-gray-400 pointer-events-none" />
                  </div>
                </div>
              </div>
            </div>

            {/* Job Description */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Job Description</h2>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description *
                  </label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => handleInputChange('description', e.target.value)}
                    placeholder="Provide a detailed description of the internship opportunity, responsibilities, and what the intern will learn..."
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Requirements & Qualifications
                  </label>
                  <textarea
                    value={formData.requirements}
                    onChange={(e) => handleInputChange('requirements', e.target.value)}
                    placeholder="List the required skills, education level, experience, etc..."
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Preferred Skills
                  </label>
                  <textarea
                    value={formData.preferredSkills}
                    onChange={(e) => handleInputChange('preferredSkills', e.target.value)}
                    placeholder="List any preferred but not required skills..."
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>

            {/* Compensation & Benefits */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Compensation & Benefits</h2>
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Compensation Type
                    </label>
                    <select
                      value={formData.compensationType}
                      onChange={(e) => handleInputChange('compensationType', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                    >
                      <option value="">Select compensation type</option>
                      <option value="paid">Paid</option>
                      <option value="unpaid">Unpaid</option>
                      <option value="stipend">Stipend</option>
                      <option value="course-credit">Course Credit</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Salary/Stipend Range
                    </label>
                    <input
                      type="text"
                      value={formData.salaryRange}
                      onChange={(e) => handleInputChange('salaryRange', e.target.value)}
                      placeholder="e.g., $20-25/hour or $5000/month"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Additional Benefits
                  </label>
                  <textarea
                    value={formData.additionalBenefits}
                    onChange={(e) => handleInputChange('additionalBenefits', e.target.value)}
                    placeholder="Mention any additional benefits like housing, transportation, mentorship, etc..."
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>

            {/* Application Process */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Application Process</h2>
              <div className="space-y-6">
                <div className="grid grid-cols-1 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Contact Email
                    </label>
                    <input
                      type="email"
                      value={formData.contactEmail}
                      onChange={(e) => handleInputChange('contactEmail', e.target.value)}
                      placeholder="recruiter@company.com"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Required Documents
                  </label>
                  <div className="grid grid-cols-2 gap-4">
                    {['Resume/CV', 'Cover Letter', 'Transcript', 'Portfolio'].map((document) => (
                      <label key={document} className="flex items-center">
                        <input
                          type="checkbox"
                          checked={formData.requiredDocuments.includes(document)}
                          onChange={(e) => handleCheckboxChange(document, e.target.checked)}
                          className="h-4 w-4 text-amber-600 focus:ring-amber-500 border-gray-300 rounded"
                        />
                        <span className="ml-2 text-sm text-gray-700">{document}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end space-x-4 pt-6">
              <button
                type="button"
                onClick={handleCancel}
                className="px-6 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => handleSubmit('draft')}
                disabled={isSubmitting}
                className="px-6 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors disabled:opacity-50"
              >
                {isSubmitting ? 'Saving...' : 'Save as Draft'}
              </button>
              <button
                type="button"
                onClick={() => handleSubmit('post')}
                disabled={isSubmitting}
                className="px-6 py-2 bg-amber-500 text-white rounded-md hover:bg-amber-600 transition-colors disabled:opacity-50"
              >
                {isSubmitting ? 'Posting...' : 'Post Opportunity'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

