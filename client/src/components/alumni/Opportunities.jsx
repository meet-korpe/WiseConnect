import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AlumniSidebar from './AlumniSidebar';
import AnimatedBackground from '../logins/AnimatedBackground';
import { useToast } from '../dashboards/ToastProvider';
import './styles/opportunities.css';
import apiFetch from '../../api';

const Opportunities = () => {
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const [internships, setInternships] = useState([]);
  const [selectedInternship, setSelectedInternship] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const [approvedApplicants, setApprovedApplicants] = useState([]);
  const [showApprovedModal, setShowApprovedModal] = useState(false);
  const [loadingApproved, setLoadingApproved] = useState(false);

  // Session validation
  useEffect(() => {
    apiFetch('/check-session', { method: 'GET' })
      .then(res => res.json())
      .then(data => {
        if (data.sessionData && data.sessionData.isAlumni && data.sessionData.userType === 'alumni') {
          setIsAuthenticated(true);
        } else {
          navigate('/alumni-login');
        }
      })
      .catch(err => {
        console.error('Failed to authenticate:', err);
        showToast('Failed to load profile', 'error');
        navigate('/alumni-login');
      })
      .finally(() => setLoading(false));
  }, [navigate, showToast]);

  // Fetch internships
  useEffect(() => {
    if (!isAuthenticated) return;
    fetch('/alumni/get-internships', { credentials: 'include' })
      .then(res => res.json())
      .then(data => setInternships(Array.isArray(data) ? data : []))
      .catch(err => {
        console.error('Failed to fetch internships:', err);
        showToast('Failed to fetch internships', 'error');
      });
  }, [isAuthenticated, showToast]);

  // Modal form change
  const handleInputChange = (field, value) => {
    setSelectedInternship(prev => ({ ...prev, [field]: value }));
  };

  // Save internship
  const handleUpdate = async () => {
    setIsSaving(true);
    try {
      const res = await fetch(`/alumni/update-internship/${selectedInternship._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(selectedInternship),
      });
      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.message || 'Failed to update internship');
      }
      const updated = await res.json();
      setInternships(prev => prev.map(i => (i._id === updated._id ? updated : i)));
      setShowModal(false);
      setSelectedInternship(null);
      showToast('Internship updated successfully', 'success');
    } catch (error) {
      console.error(error);
      showToast(error.message || 'Failed to update internship', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  // Approved applicants logic
  const fetchApprovedApplicants = async (internshipId) => {
    setLoadingApproved(true);
    try {
      const res = await fetch(`/alumni/internship/${internshipId}/approved-applicants`, { credentials: 'include' });
      const data = await res.json();
      if (data.success) {
        setApprovedApplicants(data.applicants);
        setShowApprovedModal(true);
      } else {
        showToast('Failed to fetch approved applicants', 'error');
      }
    } catch (err) {
      console.error(err);
      showToast('Error fetching approved applicants', 'error');
    } finally {
      setLoadingApproved(false);
    }
  };

  if (loading) {
    return (
      <div className="page-content flex-center" style={{ height: '100vh' }}>
        <div>Loading profile...</div>
      </div>
    );
  }

  if (!isAuthenticated) return null;

  return (
    <div className="page-content">
      <AlumniSidebar />
      <AnimatedBackground userType="alumni" />
      <div className="flex-1 bg-gray-50 min-h-screen opportunities-page">
        <div className="max-w-5xl mx-auto p-6">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900">Posted Internships</h1>
            <Link
              to="/alumni/post-opportunity"
              className="bg-amber-500 text-white px-6 py-3 rounded-lg hover:bg-amber-600 transition-colors font-medium"
            >
              Post New Opportunity
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 place-items-center">
            {internships.map((internship) => (
              <div
                key={internship._id}
                className="bg-white rounded-xl p-8 shadow-md border border-gray-200 cursor-pointer w-full max-w-lg transition-all"
              >
                <h5 className="text-2xl font-semibold text-gray-900 mb-2">{internship.positionTitle}</h5>
                <p className="text-gray-600 mb-4">{internship.company} • {internship.locationType}</p>
                <div className="flex items-center justify-between mb-4">
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold text-white 
                    ${internship.compensationType === 'paid' ? 'bg-green-600' : 'bg-gray-500'}`}>
                    {internship.compensationType
                      ? internship.compensationType.charAt(0).toUpperCase() + internship.compensationType.slice(1)
                      : 'Unknown'}
                  </span>
                  <span className="text-gray-500">
                    Posted on: <time dateTime={internship.createdAt}>{new Date(internship.createdAt).toLocaleDateString()}</time>
                  </span>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setSelectedInternship({ ...internship });
                      setShowModal(true);
                    }}
                    className="btn btn-edit text-white px-6 py-2 rounded hover:bg-blue-700" style={{ backgroundColor: '#f59e0b' }}
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => fetchApprovedApplicants(internship._id)}
                    className="btn btn-view bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700"
                  >
                    View Approved Applicants
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Modal for detail & edit */}
        {showModal && selectedInternship && (
          <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center overflow-y-auto p-4">
            <div className="bg-white max-w-3xl w-full rounded-lg p-6 shadow-lg relative max-h-[90vh] overflow-y-auto">
              <button
                onClick={() => {
                  setShowModal(false);
                  setSelectedInternship(null);
                }}
                className="absolute top-2 right-2 text-gray-600 hover:text-gray-900 font-bold text-xl"
                aria-label="Close modal"
              >
                &times;
              </button>
              <h2 className="text-2xl font-bold mb-6">Edit Internship</h2>


              {/* Editable form fields */}
              <div className="space-y-4">
                {/* Position Title */}
                <div>
                  <label className="block mb-1 font-semibold" htmlFor="positionTitle">Position Title</label>
                  <input
                    id="positionTitle"
                    type="text"
                    className="w-full border px-3 py-2 rounded"
                    value={selectedInternship.positionTitle || ''}
                    onChange={e => handleInputChange('positionTitle', e.target.value)}
                  />
                </div>


                {/* Company */}
                <div>
                  <label className="block mb-1 font-semibold" htmlFor="company">Company</label>
                  <input
                    id="company"
                    type="text"
                    className="w-full border px-3 py-2 rounded"
                    value={selectedInternship.company || ''}
                    onChange={e => handleInputChange('company', e.target.value)}
                  />
                </div>


                {/* Location Type */}
                <div>
                  <label className="block mb-1 font-semibold" htmlFor="locationType">Location Type</label>
                  <select
                    id="locationType"
                    className="w-full border px-3 py-2 rounded"
                    value={selectedInternship.locationType || ''}
                    onChange={e => handleInputChange('locationType', e.target.value)}
                  >
                    <option value="">Select location type</option>
                    <option value="remote">Remote</option>
                    <option value="hybrid">Hybrid</option>
                    <option value="onsite">On-site</option>
                  </select>
                </div>


                {/* City/State */}
                <div>
                  <label className="block mb-1 font-semibold" htmlFor="cityState">City/State</label>
                  <input
                    id="cityState"
                    type="text"
                    className="w-full border px-3 py-2 rounded"
                    value={selectedInternship.cityState || ''}
                    onChange={e => handleInputChange('cityState', e.target.value)}
                  />
                </div>


                {/* Duration */}
                <div>
                  <label className="block mb-1 font-semibold" htmlFor="duration">Duration</label>
                  <select
                    id="duration"
                    className="w-full border px-3 py-2 rounded"
                    value={selectedInternship.duration || ''}
                    onChange={e => handleInputChange('duration', e.target.value)}
                  >
                    <option value="">Select duration</option>
                    <option value="1-month">1 Month</option>
                    <option value="2-months">2 Months</option>
                    <option value="3-months">3 Months</option>
                    <option value="6-months">6 Months</option>
                    <option value="1-year">1 Year</option>
                  </select>
                </div>


                {/* Start Date */}
                <div>
                  <label className="block mb-1 font-semibold" htmlFor="startDate">Start Date</label>
                  <input
                    id="startDate"
                    type="date"
                    className="w-full border px-3 py-2 rounded"
                    value={selectedInternship.startDate ? new Date(selectedInternship.startDate).toISOString().split('T')[0] : ''}
                    onChange={e => handleInputChange('startDate', e.target.value)}
                  />
                </div>


                {/* End Date */}
                <div>
                  <label className="block mb-1 font-semibold" htmlFor="endDate">End Date</label>
                  <input
                    id="endDate"
                    type="date"
                    className="w-full border px-3 py-2 rounded"
                    value={selectedInternship.endDate ? new Date(selectedInternship.endDate).toISOString().split('T')[0] : ''}
                    onChange={e => handleInputChange('endDate', e.target.value)}
                  />
                </div>


                {/* Application Deadline */}
                <div>
                  <label className="block mb-1 font-semibold" htmlFor="applicationDeadline">Application Deadline</label>
                  <input
                    id="applicationDeadline"
                    type="date"
                    className="w-full border px-3 py-2 rounded"
                    value={selectedInternship.applicationDeadline ? new Date(selectedInternship.applicationDeadline).toISOString().split('T')[0] : ''}
                    onChange={e => handleInputChange('applicationDeadline', e.target.value)}
                  />
                </div>


                {/* Description */}
                <div>
                  <label className="block mb-1 font-semibold" htmlFor="description">Description</label>
                  <textarea
                    id="description"
                    className="w-full border px-3 py-2 rounded"
                    rows={4}
                    value={selectedInternship.description || ''}
                    onChange={e => handleInputChange('description', e.target.value)}
                  />
                </div>


                {/* Requirements */}
                <div>
                  <label className="block mb-1 font-semibold" htmlFor="requirements">Requirements</label>
                  <textarea
                    id="requirements"
                    className="w-full border px-3 py-2 rounded"
                    rows={3}
                    value={selectedInternship.requirements || ''}
                    onChange={e => handleInputChange('requirements', e.target.value)}
                  />
                </div>


                {/* Preferred Skills */}
                <div>
                  <label className="block mb-1 font-semibold" htmlFor="preferredSkills">Preferred Skills</label>
                  <textarea
                    id="preferredSkills"
                    className="w-full border px-3 py-2 rounded"
                    rows={3}
                    value={selectedInternship.preferredSkills || ''}
                    onChange={e => handleInputChange('preferredSkills', e.target.value)}
                  />
                </div>


                {/* Compensation Type */}
                <div>
                  <label className="block mb-1 font-semibold" htmlFor="compensationType">Compensation Type</label>
                  <select
                    id="compensationType"
                    className="w-full border px-3 py-2 rounded"
                    value={selectedInternship.compensationType || ''}
                    onChange={e => handleInputChange('compensationType', e.target.value)}
                  >
                    <option value="">Select compensation type</option>
                    <option value="paid">Paid</option>
                    <option value="unpaid">Unpaid</option>
                    <option value="stipend">Stipend</option>
                    <option value="course-credit">Course Credit</option>
                  </select>
                </div>


                {/* Salary/Stipend Range */}
                <div>
                  <label className="block mb-1 font-semibold" htmlFor="salaryRange">Salary/Stipend Range</label>
                  <input
                    id="salaryRange"
                    type="text"
                    className="w-full border px-3 py-2 rounded"
                    placeholder="e.g., $20-25/hour or $5000/month"
                    value={selectedInternship.salaryRange || ''}
                    onChange={e => handleInputChange('salaryRange', e.target.value)}
                  />
                </div>


                {/* Additional Benefits */}
                <div>
                  <label className="block mb-1 font-semibold" htmlFor="additionalBenefits">Additional Benefits</label>
                  <textarea id="additionalBenefits"
                    className="w-full border px-3 py-2 rounded"
                    rows={3}
                    value={selectedInternship.additionalBenefits || ''}
                    onChange={e => handleInputChange('additionalBenefits', e.target.value)}
                  />
                </div>


                {/* Contact Email */}
                <div>
                  <label className="block mb-1 font-semibold" htmlFor="contactEmail">Contact Email</label>
                  <input
                    id="contactEmail"
                    type="email"
                    className="w-full border px-3 py-2 rounded"
                    placeholder="recruiter@company.com"
                    value={selectedInternship.contactEmail || ''}
                    onChange={e => handleInputChange('contactEmail', e.target.value)}
                  />
                </div>


                {/* Required Documents */}
                <div>
                  <label className="block mb-1 font-semibold">Required Documents</label>
                  <div className="grid grid-cols-2 gap-2">
                    {['Resume/CV', 'Cover Letter', 'Transcript', 'Portfolio'].map((doc) => (
                      <label key={doc} className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          checked={selectedInternship.requiredDocuments?.includes(doc) || false}
                          onChange={(e) => {
                            const checked = e.target.checked;
                            let updatedDocs = selectedInternship.requiredDocuments || [];
                            if (checked) {
                              updatedDocs = [...updatedDocs, doc];
                            } else {
                              updatedDocs = updatedDocs.filter(d => d !== doc);
                            }
                            handleInputChange('requiredDocuments', updatedDocs);
                          }}
                          className="h-4 w-4 text-amber-600 border-gray-300 rounded"
                        />
                        <span>{doc}</span>
                      </label>
                    ))}      </div>
                </div>
              </div>


              <div className="mt-6 flex justify-end space-x-3">
                <button
                  onClick={() => {
                    setShowModal(false);
                    setSelectedInternship(null);
                  }}
                  className="px-5 py-2 border border-gray-300 rounded hover:bg-gray-100"
                  disabled={isSaving}
                >
                  Cancel
                </button>
                <button
                  onClick={handleUpdate}
                  className="bg-amber-500 text-white px-6 py-2 rounded hover:bg-amber-600 disabled:opacity-50"
                  disabled={isSaving}
                >
                  {isSaving ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </div>
          </div>
        )}


        {/* Approved Applicants Modal */}
        {showApprovedModal && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center overflow-y-auto p-4"
            onClick={() => setShowApprovedModal(false)}
          >
            <div
              className="bg-white max-w-2xl w-full rounded-lg p-6 shadow-lg relative max-h-[80vh] overflow-y-auto"
              onClick={e => e.stopPropagation()}
            >
              <button
                onClick={() => setShowApprovedModal(false)}
                className="absolute top-2 right-2 text-gray-600 hover:text-gray-900 font-bold text-xl"
                aria-label="Close modal"
              >
                &times;
              </button>
              <h2 className="text-2xl font-bold mb-4">Approved Applicants</h2>
              {loadingApproved ? (
                <p>Loading approved applicants...</p>
              ) : approvedApplicants.length === 0 ? (
                <p>No approved applicants found.</p>
              ) : (
                <ul>
                  {approvedApplicants.map(applicant => (
                    <li key={applicant._id} className="mb-3 border-b border-gray-200 pb-2">
                      <strong>{applicant.name}</strong>  •  {applicant.email}  •    {applicant.phone} •  Year: {applicant.year}
                    </li>
                  ))}
                </ul>
              )}
              <button
                onClick={() => setShowApprovedModal(false)}
                className="mt-4 px-4 py-2 bg-amber-500 text-white rounded hover:bg-amber-600"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Opportunities;
