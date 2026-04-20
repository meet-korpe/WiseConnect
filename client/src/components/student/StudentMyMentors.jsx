import React, { useState, useEffect } from "react";
import "./styles/mymentors.css";
import Sidebar from "../student/StudentSidebar.jsx";
import AnimatedBackground from "../logins/AnimatedBackground.jsx";
import { useNavigate } from "react-router-dom";
import { useToast } from "../dashboards/ToastProvider";

function StudentMyMentors() {
    const [query, setQuery] = useState("");
    const [mentors, setMentors] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    const navigate = useNavigate();
    const { showToast } = useToast();

    useEffect(() => {
        fetch('/check-session', { method: 'GET', credentials: 'include' })
            .then(res => res.json())
            .then(data => {
                if (data.sessionData && data.sessionData.isStudent && data.sessionData.userType === 'student') {
                    setIsAuthenticated(true);
                } else {
                    navigate('/student-login');
                }
            })
            .catch(err => {
                console.error('Failed to authenticate:', err);
                showToast('Failed to load profile', 'error');
                navigate('/student-login');
            })
            .finally(() => setLoading(false));
    }, [navigate, showToast]);

    // Fetch approved mentors (those with accepted mentorship requests) for logged-in student
    useEffect(() => {
        const fetchMentors = async () => {
            try {
                const response = await fetch('/student/get-approved-mentors', {
                    credentials: 'include',  // send session cookies if used
                });
                if (!response.ok) {
                    throw new Error('Failed to fetch mentors');
                }
                const data = await response.json();
                setMentors(data.mentors);
            } catch (error) {
                console.error('Error fetching mentors:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchMentors();
    }, []);

    // Filter mentors based on query (name or title)
    const filteredMentors = mentors.filter(m =>
        m.name.toLowerCase().includes(query.toLowerCase()) ||
        (m.title && m.title.toLowerCase().includes(query.toLowerCase()))
    );

    if (loading) return <div className="page-content" style={{ textAlign: 'center', marginTop: '5rem' }}>Loading mentors...</div>;

    return (
        <div className="page-content" style={{ display: 'flex', height: '100vh' }}>
            <Sidebar />
            <AnimatedBackground userType="student" />
            <div className="mentors-page" style={{ margin: '3rem', width: '100%' }}>
                <div className="page-header">
                    <h1>My Mentors</h1>
                </div>

                <div className="filters-bar">
                    <input
                        className="search-input"
                        placeholder="Search mentors by name or role"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                    />
                </div>

                <div className="mentors-grid">
                    {filteredMentors.length === 0 ? (
                        <p>No mentors found.</p>
                    ) : (
                        filteredMentors.map(m => (
                            <div key={m.id} className="mentor-card">
                                <div className="mentor-main">
                                    <div className="avatar" style={{ backgroundColor: '#10B981' }}>{m.initials}</div>
                                    <div>
                                        <div className="mentor-name">{m.name}</div>
                                        <div className="muted">{m.title}</div>
                                        <div className="muted small">Mentoring since: {m.since}</div>
                                    </div>
                                </div>
                                <div className="mentor-actions">
                                    <span className="chip">Active</span>
                                    <div className="action-row">
                                        {/* Removed "Schedule Meeting" button */}
                                        <button className="border-2 border-[#10B981] text-[#10B981] hover:bg-[#10B981] hover:text-white transition-all rounded-md px-4 py-2">
                                            Send Message
                                        </button>

                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}

export default StudentMyMentors;
