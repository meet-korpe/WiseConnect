import React, { useState, useEffect } from 'react';
import FacultySidebar from './FacultySidebar';
import AnimatedBackground from '../logins/AnimatedBackground.jsx';
import { useToast } from "../dashboards/ToastProvider";
import { useNavigate } from "react-router-dom";

const FacultyInternship = () => {
    const navigate = useNavigate();
    const { showToast } = useToast();
    const [internships, setInternships] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedInternship, setSelectedInternship] = useState(null);
    const [showApplicants, setShowApplicants] = useState(false);
    const [applicants, setApplicants] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    useEffect(() => {
        fetch("/check-session", {
            method: "GET",
            credentials: "include",
        })
            .then((res) => res.json())
            .then((data) => {
                if (
                    data.sessionData &&
                    data.sessionData.isFaculty &&
                    data.sessionData.userType === "faculty"
                ) {
                    setIsAuthenticated(true);
                    return fetch("/faculty/get-all-internships", {
                        method: "GET",
                        credentials: "include",
                    });
                } else {
                    navigate("/faculty-login");  // Redirect to faculty login
                    return Promise.reject("Not authenticated");
                }
            })
            .then((res) => res.json())
            .then((data) => {
                if (data && data.success) {
                    setInternships(data.internships);
                } else {
                    showToast("Failed to load internships", "error");
                }
            })
            .catch((err) => {
                if (err !== "Not authenticated") {
                    console.error("Error loading internships:", err);
                    showToast("Failed to load internships", "error");
                }
            })
            .finally(() => setLoading(false));
    }, [navigate, showToast]);

    const handleSearch = (e) => setSearchTerm(e.target.value);

    const filteredInternships = internships.filter(i =>
        i.positionTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
        i.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
        i.locationType.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const fetchApplicants = async (internshipId) => {
        setLoading(true);
        try {
            const res = await fetch(`/faculty/internship/${internshipId}/applicants`, {
                credentials: "include",
            });
            const data = await res.json();
            if (data.success) {
                setApplicants(data.applicants);
            } else {
                setApplicants([]);
                showToast("Failed to load applicants", "error");
            }
        } catch (err) {
            setApplicants([]);
            showToast("Error loading applicants", "error");
        } finally {
            setLoading(false);
        }
    };


    const showInternshipModal = (internship) => {
        setSelectedInternship(internship);
        setShowApplicants(false);
    };

    const showApplicantsModal = (internshipId) => {
        setSelectedInternship(internships.find(i => i._id === internshipId));
        setShowApplicants(true);
        fetchApplicants(internshipId);
    };


    const handleApprove = async (studentId) => {
        try {
            const res = await fetch(`/faculty/internship/approve`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ internshipId: selectedInternship._id, studentId }),
                credentials: 'include'
            });
            const data = await res.json();
            if (res.ok && data.success) {
                showToast('Student application approved!', 'success');
                fetchApplicants(selectedInternship._id); // Refresh list
            } else {
                showToast(data.error || 'Failed to approve application', 'error');
            }
        } catch (error) {
            showToast('Error approving application. Please try again.', 'error');
        }
    };

    const handleReject = async (studentId) => {
        try {
            const res = await fetch(`/faculty/internship/reject`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ internshipId: selectedInternship._id, studentId }),
                credentials: 'include'
            });
            const data = await res.json();
            if (res.ok && data.success) {
                showToast('Student application rejected.', 'success');
                fetchApplicants(selectedInternship._id); // Refresh list
            } else {
                showToast(data.error || 'Failed to reject application', 'error');
            }
        } catch (error) {
            showToast('Error rejecting application. Please try again.', 'error');
        }
    };


    const closeModal = () => {
        setSelectedInternship(null);
        setShowApplicants(false);
        setApplicants([]);
    };

    const formatDate = d => d ? new Date(d).toLocaleDateString() : 'N/A';

    return (
        <div className="min-h-screen bg-gray-50 flex">
            <FacultySidebar />
            <AnimatedBackground userType="faculty" />

            <main className="p-8 flex-1" style={{ marginTop: '3rem' }}>
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-3xl font-bold">Internships</h1>
                    <input
                        type="text"
                        className="border p-2 rounded w-72"
                        placeholder="Search internships..."
                        value={searchTerm}
                        onChange={handleSearch}
                    />
                </div>
                {loading ? (
                    <div>Loading internships...</div>
                ) : filteredInternships.length === 0 ? (
                    <p className="text-gray-500 italic text-center mt-8">No internships available.</p>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                        {filteredInternships.map(i => (
                            <div key={i._id} className="bg-white p-5 rounded-lg shadow">
                                <div className="font-semibold text-lg mb-1">{i.positionTitle}</div>
                                <div className="text-sm text-gray-700 mb-2">{i.company} • {i.locationType.charAt(0).toUpperCase() + i.locationType.slice(1)}</div>
                                <div className="flex gap-2 mb-3">
                                    <span className="px-3 py-1 rounded-full bg-yellow-400 text-white text-xs font-medium">{i.duration}</span>
                                    <span className="px-3 py-1 rounded-full bg-blue-500 text-white text-xs font-medium">{i.compensationType}</span>
                                    {i.cityState && <span className="px-3 py-1 rounded-full bg-gray-500 text-white text-xs font-medium">{i.cityState}</span>}
                                </div>
                                <div className="flex gap-3">
                                    <button
                                        className="px-4 py-1 bg-amber-500 text-white rounded hover:bg-amber-600"
                                        onClick={() => showInternshipModal(i)}
                                    >Details</button>
                                    <button
                                        className="px-4 py-1 bg-green-600 text-white rounded hover:bg-green-700"
                                        onClick={() => showApplicantsModal(i._id)}
                                    >Applicants</button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {selectedInternship && !showApplicants && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-20">
                        <div className="bg-white rounded-lg p-7 relative shadow-lg w-full max-w-xl">
                            <button className="absolute top-2 right-2 text-gray-500 text-xl"
                                onClick={closeModal}>&times;</button>
                            <h2 className="text-xl font-bold mb-3">{selectedInternship.positionTitle}</h2>
                            <div className="mb-2"><b>Company:</b> {selectedInternship.company}</div>
                            <div className="mb-2"><b>Location:</b> {selectedInternship.locationType + (selectedInternship.cityState ? ' • ' + selectedInternship.cityState : '')}</div>
                            <div className="mb-2"><b>Duration:</b> {selectedInternship.duration}</div>
                            <div className="mb-2"><b>Start Date:</b> {formatDate(selectedInternship.startDate)}</div>
                            <div className="mb-2"><b>End Date:</b> {formatDate(selectedInternship.endDate)}</div>
                            <div className="mb-2"><b>Application Deadline:</b> {formatDate(selectedInternship.applicationDeadline)}</div>
                            <div className="mb-2"><b>Description:</b> {selectedInternship.description}</div>
                            <div className="mb-2"><b>Requirements:</b> {selectedInternship.requirements || 'N/A'}</div>
                            <div className="mb-2"><b>Preferred Skills:</b> {selectedInternship.preferredSkills || 'N/A'}</div>
                            <div className="mb-2"><b>Compensation:</b> {selectedInternship.compensationType}</div>
                            <div className="mb-2"><b>Salary Range:</b> {selectedInternship.salaryRange || 'N/A'}</div>
                            <div className="mb-2"><b>Additional Benefits:</b> {selectedInternship.additionalBenefits || 'N/A'}</div>
                            <div className="mb-2"><b>Contact Email:</b> {selectedInternship.contactEmail || 'N/A'}</div>
                            <div className="mb-2"><b>Required Documents:</b> {selectedInternship.requiredDocuments && selectedInternship.requiredDocuments.length ? selectedInternship.requiredDocuments.join(', ') : 'N/A'}</div>
                        </div>
                    </div>
                )}

                {selectedInternship && showApplicants && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-20">
                        <div className="bg-white rounded-lg p-7 relative shadow-lg w-full max-w-xl">
                            <button className="absolute top-2 right-2 text-gray-500 text-xl"
                                onClick={closeModal}>&times;</button>
                            <h2 className="text-xl font-bold mb-3">Applicants for {selectedInternship.positionTitle}</h2>
                            {loading ?
                                <div>Loading applicants...</div>
                                :
                                <>
                                    {(!applicants || applicants.length === 0) ?
                                        <div>No students have applied for this internship.</div>
                                        :
                                        <ul className="divide-y divide-gray-200">
                                            {applicants.map((student) => (
                                                <li key={student._id} className="py-3 flex justify-between items-center">
                                                    <span>
                                                        {student.name} ({student.email})<br />
                                                        <span className="text-xs text-gray-500">Year: {student.year}</span>
                                                    </span>
                                                    <span>
                                                        {(student.status === "pending") ? (
                                                            <>
                                                                <button onClick={() => handleApprove(student._id)} className="px-3 py-1 bg-green-500 text-white rounded mr-2 hover:bg-green-600">Approve</button>
                                                                <button onClick={() => handleReject(student._id)} className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600">Reject</button>
                                                            </>
                                                        ) : (
                                                            <span className={`font-semibold ${student.status === "approved" ? "text-green-600" : "text-red-600"}`}>
                                                                {student.status.charAt(0).toUpperCase() + student.status.slice(1)}
                                                            </span>
                                                        )}
                                                    </span>
                                                </li>
                                            ))}

                                        </ul>
                                    }
                                </>
                            }
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
};

export default FacultyInternship;
