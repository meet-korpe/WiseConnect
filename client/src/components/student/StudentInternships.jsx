import React, { useState, useEffect } from "react";
import "./styles/internships.css";
import Sidebar from "./StudentSidebar";
import AnimatedBackground from "../logins/AnimatedBackground.jsx";
import { useNavigate } from "react-router-dom";
import { useToast } from "../dashboards/ToastProvider";

function StudentInternships() {
    const navigate = useNavigate();
    const { showToast } = useToast();
    const [loading, setLoading] = useState(true);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [internships, setInternships] = useState([]);
    const [selectedInternship, setSelectedInternship] = useState(null);

    useEffect(() => {
        fetch("/check-session", {
            method: "GET",
            credentials: "include",
        })
            .then((res) => res.json())
            .then((data) => {
                if (
                    data.sessionData &&
                    data.sessionData.isStudent &&
                    data.sessionData.userType === "student"
                ) {
                    setIsAuthenticated(true);
                    return fetch("/student/get-active-internships", {
                        method: "GET",
                        credentials: "include",
                    });
                } else {
                    navigate("/student-login");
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

    const closeModal = () => setSelectedInternship(null);

    const formatDate = (dateStr) => {
        if (!dateStr) return "N/A";
        const date = new Date(dateStr);
        return date.toLocaleDateString();
    };

    const DocumentIcon = () => (
        <svg
            width="16"
            height="16"
            fill="currentColor"
            viewBox="0 0 16 16"
            className="internship-doc-icon"
        >
            <path d="M4 1a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V5.414a2 2 0 00-.586-1.414l-3.414-3.414A2 2 0 008.586 1H4zm3 4a1 1 0 110-2 1 1 0 010 2z" />
        </svg>
    );

    // Function to apply for an internship
    const applyForInternship = async (internshipId) => {
        try {
            setLoading(true);
            const response = await fetch("/student/apply-internship", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                credentials: "include",
                body: JSON.stringify({ internshipId }),
            });

            const data = await response.json();

            if (response.ok && data.success) {
                showToast("Application submitted successfully!", "success");
            } else {
                showToast(data.error || "Failed to submit application", "error");
            }
        } catch (error) {
            showToast("Error submitting application, please try again.", "error");
            console.error("Apply error:", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="page-content" style={{ display: "flex", height: "100vh" }}>
            <Sidebar />
            <AnimatedBackground userType="student" />
            <div className="internships-page internships-main">
                <div className="page-header">
                    <h1>Internships</h1>
                </div>

                <div className="internships-grid">
                    {internships.length === 0 ? (
                        <p>No active internships available currently.</p>
                    ) : (
                        internships.map((internship) => (
                            <div
                                key={internship._id}
                                className="internship-card"
                                tabIndex={0}
                            >
                                <div>
                                    <div className="internship-title">
                                        {internship.positionTitle}
                                    </div>
                                    <div className="internship-muted">
                                        {internship.company} •{" "}
                                        {internship.locationType.charAt(0).toUpperCase() +
                                            internship.locationType.slice(1)}
                                    </div>
                                    <div className="internship-badges">
                                        <span className="badge badge-orange">
                                            {internship.duration}
                                        </span>
                                        {internship.compensationType && (
                                            <span className="badge badge-blue">
                                                {internship.compensationType.replace("-", " ")}
                                            </span>
                                        )}
                                        {internship.cityState && (
                                            <span className="badge badge-grey">{internship.cityState}</span>
                                        )}
                                    </div>
                                </div>
                                <div className="internship-btns">
                                    <button
                                        className="btn btn-details" style={{backgroundColor: '#10b981'}}
                                        onClick={() => setSelectedInternship(internship)}
                                    >
                                        View Details
                                    </button>
                                    <button
                                        className="btn btn-apply"
                                        onClick={() => applyForInternship(internship._id)}
                                        disabled={loading}
                                    >
                                        {loading ? "Applying..." : "Apply Now"}
                                    </button>
                                </div>
                            </div>
                        ))
                    )}
                </div>
                {selectedInternship && (
                    <div
                        className="internship-modal-overlay"
                        onClick={closeModal}
                    >
                        <div
                            className="internship-modal-content"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <h2 className="internship-modal-title">
                                {selectedInternship.positionTitle}
                            </h2>
                            <div className="internship-modal-section internship-modal-meta">
                                <div>
                                    <b>Company: </b>
                                    {selectedInternship.company}
                                </div>
                                <div>
                                    <b>Type: </b>
                                    {selectedInternship.locationType?.charAt(0).toUpperCase() +
                                        selectedInternship.locationType?.slice(1) || "N/A"}
                                </div>
                                <div>
                                    <b>City/State: </b>
                                    {selectedInternship.cityState || "N/A"}
                                </div>
                                <div>
                                    <b>Status: </b>
                                    {selectedInternship.status || "N/A"}
                                </div>
                            </div>
                            <div className="internship-modal-section internship-modal-dates">
                                <div>
                                    <b>Duration: </b>
                                    {selectedInternship.duration || "N/A"}
                                </div>
                                <div>
                                    <b>Start Date: </b>
                                    {formatDate(selectedInternship.startDate)}
                                </div>
                                <div>
                                    <b>End Date: </b>
                                    {formatDate(selectedInternship.endDate)}
                                </div>
                                <div>
                                    <b>Deadline: </b>
                                    {formatDate(selectedInternship.applicationDeadline)}
                                </div>
                            </div>
                            <div className="internship-modal-section">
                                <b>Posted By:</b> {selectedInternship.postedBy?.name || "N/A"}
                            </div>
                            <div className="internship-modal-section">
                                <h3>
                                    <b>Description</b>
                                </h3>
                                <div>{selectedInternship.description || "N/A"}</div>
                            </div>
                            {selectedInternship.requirements && (
                                <div className="internship-modal-section">
                                    <h3>
                                        <b>Requirements</b>
                                    </h3>
                                    <div>{selectedInternship.requirements}</div>
                                </div>
                            )}
                            {selectedInternship.preferredSkills && (
                                <div className="internship-modal-section">
                                    <h3>
                                        <b>Preferred Skills</b>
                                    </h3>
                                    <div>{selectedInternship.preferredSkills}</div>
                                </div>
                            )}
                            <div className="internship-modal-section">
                                <h3>
                                    <b>Compensation & Benefits</b>
                                </h3>
                                <span className="badge badge-blue">
                                    {selectedInternship.compensationType || "N/A"}
                                </span>
                                {selectedInternship.salaryRange && (
                                    <div className="common-div">
                                        Salary Range: {selectedInternship.salaryRange}
                                    </div>
                                )}
                                {selectedInternship.additionalBenefits && (
                                    <div className="common-div">
                                        Other Benefits: {selectedInternship.additionalBenefits}
                                    </div>
                                )}
                            </div>
                            {selectedInternship.contactEmail && (
                                <div className="internship-modal-section">
                                    <h3>
                                        <b>Contact Email</b>
                                    </h3>
                                    <a
                                        href={`mailto:${selectedInternship.contactEmail}`}
                                        className="internship-modal-email"
                                    >
                                        {selectedInternship.contactEmail}
                                    </a>
                                </div>
                            )}
                            {selectedInternship.requiredDocuments &&
                                selectedInternship.requiredDocuments.length > 0 && (
                                    <div className="internship-modal-section">
                                        <h3>
                                            <b>Required Documents</b>
                                        </h3>
                                        <ul className="internship-modal-docs-list">
                                            {selectedInternship.requiredDocuments.map((doc) => (
                                                <li key={doc} className="internship-modal-doc">
                                                    <span className="internship-modal-doc-icon">
                                                        <DocumentIcon />
                                                    </span>
                                                    {doc}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                )}
                            <div className="internship-modal-footer">
                                <span>Created: {formatDate(selectedInternship.createdAt)}</span>
                                <span>Updated: {formatDate(selectedInternship.updatedAt)}</span>
                                <button className="btn btn-close" onClick={closeModal}>
                                    Close
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default StudentInternships;
