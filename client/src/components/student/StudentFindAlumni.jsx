import React, { useState, useEffect } from "react";
import Sidebar from "../student/StudentSidebar.jsx";
import "../student/styles/overview.css";
import AnimatedBackground from '../logins/AnimatedBackground.jsx';
import { useNavigate } from "react-router-dom";
import { useToast } from "../dashboards/ToastProvider";
import apiFetch from '../../api';

function StudentFindAlumni() {
    const [alumni, setAlumni] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [loading, setLoading] = useState(true);
    const [requestedMentorshipIds, setRequestedMentorshipIds] = useState([]);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [myRequestedAlumniIds, setMyRequestedAlumniIds] = useState([]);

    const navigate = useNavigate();
    const { showToast } = useToast();

    useEffect(() => {
        apiFetch('/check-session', { method: 'GET' })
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

    useEffect(() => {
        const fetchAlumni = async () => {
            try {
                const response = await fetch('/student/get-all-alumni');
                const data = await response.json();
                setAlumni(data);
            } catch (error) {
                console.error('Error fetching alumni:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchAlumni();
    }, []);

    useEffect(() => {
        const fetchMentorshipRequests = async () => {
            try {
                const res = await fetch('/student/my-mentorship-requests', {
                    credentials: 'include',
                });
                const data = await res.json();
                if (res.ok && data.requests) {
                    setMyRequestedAlumniIds(data.requests);
                }
            } catch (error) {
                console.error('Failed to fetch mentorship requests', error);
            }
        };

        fetchMentorshipRequests();
    }, []);

    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
    };

    const filteredAlumni = alumni.filter(alumnus =>
        `${alumnus.firstName} ${alumnus.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (alumnus.academic?.degree ?? '').toLowerCase().includes(searchTerm.toLowerCase()) ||
        (alumnus.professional?.currentRole ?? '').toLowerCase().includes(searchTerm.toLowerCase()) ||
        (alumnus.academic?.graduationYear ?? '').includes(searchTerm)
    );

    const requestMentorship = async (alumnusId) => {
        try {
            const response = await fetch('/student/post-mentorship-request', {
                method: 'POST',
                credentials: 'include', // Include cookies/session if used
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ alumniId: alumnusId }),
            });

            const data = await response.json();

            if (response.ok) {
                setRequestedMentorshipIds(prev => [...prev, alumnusId]);
                showToast('Mentorship request sent successfully', 'success');
            } else {
                showToast(data.message || 'Failed to send mentorship request', 'error');
            }
        } catch (error) {
            console.error('Error sending mentorship request:', error);
            showToast('Error sending mentorship request', 'error');
        }
    };


    return (
        <div className="page-content" style={{ display: 'flex', height: '100vh', backgroundColor: '#f7f9fc' }}>
            <Sidebar />
            <AnimatedBackground userType="student" />
            <div className="content-page" style={{ margin: '3rem 2rem 0 2rem', padding: '1rem', flexGrow: 1, overflowY: 'auto' }}>
                <h2 className="text-3xl" style={{ fontWeight: '700', color: '#222', marginBottom: '1rem' }}>Find Alumni</h2>
                <input
                    type="text"
                    placeholder="Search alumni by name, degree, or role..."
                    value={searchTerm}
                    onChange={handleSearchChange}
                    style={{
                        width: '100%',
                        padding: '10px 15px',
                        marginBottom: '1.5rem',
                        fontSize: '1.1rem',
                        borderRadius: '6px',
                        border: '1px solid #ccc',
                        boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.1)',
                        outline: 'none',
                        transition: 'border-color 0.3s ease',
                    }}
                    onFocus={e => e.target.style.borderColor = '#007bff'}
                    onBlur={e => e.target.style.borderColor = '#ccc'}
                />

                {loading ? (
                    <div style={{ textAlign: 'center', marginTop: '5rem', fontSize: '1.25rem', color: '#666' }}>
                        Loading alumni...
                    </div>
                ) : filteredAlumni.length === 0 ? (
                    <div style={{ textAlign: 'center', marginTop: '5rem', fontSize: '1.25rem', color: '#999' }}>
                        No alumni found.
                    </div>
                ) : (
                    <div
                        style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fill, minmax(270px, 1fr))',
                            gap: '1.5rem',
                        }}
                    >
                        {filteredAlumni.map(alumnus => (
                            <div
                                key={alumnus._id}
                                style={{
                                    backgroundColor: 'white',
                                    borderRadius: '10px',
                                    padding: '1.5rem',
                                    boxShadow: '0 3px 8px rgba(0,0,0,0.1)',
                                    transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                                    cursor: 'default',
                                }}
                                onMouseEnter={e => {
                                    e.currentTarget.style.transform = 'translateY(-6px)';
                                    e.currentTarget.style.boxShadow = '0 8px 20px rgba(0,0,0,0.15)';
                                }}
                                onMouseLeave={e => {
                                    e.currentTarget.style.transform = 'translateY(0)';
                                    e.currentTarget.style.boxShadow = '0 3px 8px rgba(0,0,0,0.1)';
                                }}
                            >
                                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1rem' }}>
                                    <div
                                        style={{
                                            width: '60px',
                                            height: '60px',
                                            borderRadius: '50%',
                                            backgroundColor: '#10B981',
                                            color: 'white',
                                            fontSize: '1.5rem',
                                            fontWeight: '700',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            marginRight: '1rem',
                                            userSelect: 'none',
                                        }}
                                    >
                                        {alumnus.firstName.charAt(0)}{alumnus.lastName.charAt(0)}
                                    </div>
                                    <h3 style={{ margin: 0, fontSize: '1.3rem', color: '#222' }}>
                                        {alumnus.firstName} {alumnus.lastName}
                                    </h3>
                                </div>
                                <p><strong>Degree: </strong>{alumnus.academic?.degree || 'N/A'}</p>
                                <p><strong>Graduation Year: </strong>{alumnus.academic?.graduationYear || 'N/A'}</p>
                                <p><strong>Current Role: </strong>{alumnus.professional?.currentRole || 'N/A'}</p>
                                <p><strong>Company: </strong>{alumnus.professional?.company || 'N/A'}</p>
                                <button
                                    disabled={myRequestedAlumniIds.includes(alumnus._id) || requestedMentorshipIds.includes(alumnus._id)}
                                    onClick={() => requestMentorship(alumnus._id)}
                                    style={{
                                        marginTop: '1rem',
                                        padding: '0.5rem 1rem',
                                        cursor: (myRequestedAlumniIds.includes(alumnus._id) || requestedMentorshipIds.includes(alumnus._id)) ? 'not-allowed' : 'pointer',
                                        backgroundColor: (myRequestedAlumniIds.includes(alumnus._id) || requestedMentorshipIds.includes(alumnus._id)) ? '#6c757d' : '#10B981',  // disabled gray
                                        color: 'white',
                                        border: 'none',
                                        borderRadius: '6px',
                                        fontWeight: '600',
                                        transition: 'background-color 0.3s ease',
                                    }}
                                    onMouseEnter={e => {
                                        if (!(myRequestedAlumniIds.includes(alumnus._id) || requestedMentorshipIds.includes(alumnus._id)))
                                            e.currentTarget.style.backgroundColor = '#047857'; // emerald-700 (hover)
                                    }}
                                    onMouseLeave={e => {
                                        if (!(myRequestedAlumniIds.includes(alumnus._id) || requestedMentorshipIds.includes(alumnus._id)))
                                            e.currentTarget.style.backgroundColor = '#10B981'; // emerald-500
                                    }}
                                >
                                    {(myRequestedAlumniIds.includes(alumnus._id) || requestedMentorshipIds.includes(alumnus._id)) ? 'Requested' : 'Request Mentorship'}
                                </button>


                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

export default StudentFindAlumni;
