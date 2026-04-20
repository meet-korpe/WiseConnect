import React, { useState, useEffect } from "react";
import Sidebar from "../student/StudentSidebar.jsx";
import "../student/styles/overview.css";
import AnimatedBackground from '../logins/AnimatedBackground.jsx';
import { useNavigate } from "react-router-dom";
    import { useToast } from "../dashboards/ToastProvider.jsx";

function StudentOverview() {
    const [profile, setProfile] = useState({
        name: '',
        alumniConnections: 0,
        activeMentors: 0,
        applicationsSent: 0,
    });
    const [mentorshipUpdates, setMentorshipUpdates] = useState([]);
    const [upcomingEvents, setUpcomingEvents] = useState([]);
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

    useEffect(() => {

        fetch('/student/profile-summary', { credentials: 'include' })
            .then(res => res.json())
            .then(data => {
                setProfile({
                    name: data.name || '',
                    alumniConnections: data.alumniConnections || 0,
                    activeMentors: data.activeMentors || 0,
                    applicationsSent: data.applicationsSent || 0,
                });
            })
            .catch(() => { });
        // Fetch upcoming college events (not student-registered)
        fetch('/student/events/upcoming')
            .then(res => res.json())
            .then(data => setUpcomingEvents(data.events || []))
            .catch(() => { });

        // Fetch mentorship updates for this student
        fetch('/student/mentorship-updates')
            .then(res => res.json())
            .then(data => setMentorshipUpdates(data.updates || []))
            .catch(() => { });
    }, []);

    return (
        <div className="page-content" style={{ display: 'flex', height: '100vh', backgroundColor: '#f5f7fa' }}>
            <Sidebar />
            <AnimatedBackground userType="student" />

            <div className="overview-page" style={{ marginTop: '3rem', padding: '2rem', flexGrow: 1, overflowY: 'auto' }}>
                <div className="page-header" style={{ marginBottom: '2rem' }}>
                    <h1 style={{ fontSize: '2.5rem', fontWeight: '700', color: '#111' }}>Welcome back, {profile.name || 'Student'}</h1>
                    <span
                        className="status-badge"
                        style={{
                            backgroundColor: '#10B981',
                            color: 'white',
                            padding: '0.3rem 1rem',
                            borderRadius: '9999px',
                            fontWeight: '600',
                            fontSize: '0.875rem',
                            marginTop: '0.5rem',
                            display: 'inline-block',
                            letterSpacing: '0.05em',
                        }}
                    >
                        Active Student
                    </span>
                </div>

                <div
                    className="stats-grid"
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                        gap: '1.5rem',
                        marginBottom: '3rem',
                    }}
                >
                    {[
                        { label: 'Alumni Connections', value: profile.alumniConnections },
                        { label: 'Active Mentors', value: profile.activeMentors },
                        { label: 'Applications Sent', value: profile.applicationsSent },
                    ].map((stat) => (
                        <div
                            key={stat.label}
                            className="stat-card"
                            style={{
                                backgroundColor: 'white',
                                borderRadius: '12px',
                                padding: '1.5rem',
                                boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
                                textAlign: 'center',
                            }}
                        >
                            <div
                                className="stat-number"
                                style={{ fontSize: '2.25rem', fontWeight: '700', color: '#111', marginBottom: '0.5rem' }}
                            >
                                {stat.value}
                            </div>
                            <div className="stat-label" style={{ fontSize: '1rem', fontWeight: '600', color: '#555' }}>
                                {stat.label}
                            </div>
                        </div>
                    ))}
                </div>

                <div
                    className="content-grid"
                    style={{ display: 'flex', gap: '2rem', flexDirection: window.innerWidth < 768 ? 'column' : 'row' }}
                >
                    <section className="mentorship-updates" style={{ flex: 1, backgroundColor: 'white', borderRadius: '12px', padding: '1.5rem', boxShadow: '0 2px 12px rgba(0,0,0,0.08)' }}>
                        <h2 style={{ fontWeight: '700', fontSize: '1.5rem', marginBottom: '1rem', color: '#222' }}>Mentorship Updates</h2>
                        {loading ? (
                            <p style={{ color: '#888' }}>Loading mentorship updates...</p>
                        ) : mentorshipUpdates.length === 0 ? (
                            <p style={{ color: '#999' }}>No recent mentorship updates.</p>
                        ) : (
                            <ul className="activity-list" style={{ listStyleType: 'none', padding: 0, margin: 0 }}>
                                {mentorshipUpdates.map((update) => (
                                    <li
                                        key={update.id}
                                        style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            marginBottom: '1rem',
                                            gap: '1rem',
                                        }}
                                    >
                                        <div
                                            className="avatar"
                                            style={{
                                                backgroundColor: '#10B981',
                                                color: 'white',
                                                borderRadius: '50%',
                                                height: '40px',
                                                width: '40px',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                fontWeight: '700',
                                                fontSize: '1.1rem',
                                                userSelect: 'none',
                                            }}
                                        >
                                            {update.initials}
                                        </div>
                                        <div className="activity-body" style={{ flexGrow: 1 }}>
                                            <div style={{ color: '#111', fontWeight: '600' }}>{update.message}</div>
                                            <span className="muted" style={{ color: '#777', fontSize: '0.85rem' }}>
                                                {new Date(update.date).toLocaleDateString()}
                                            </span>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </section>

                    <section className="upcoming-events" style={{ flex: 1, backgroundColor: 'white', borderRadius: '12px', padding: '1.5rem', boxShadow: '0 2px 12px rgba(0,0,0,0.08)' }}>
                        <h2 style={{ fontWeight: '700', fontSize: '1.5rem', marginBottom: '1rem', color: '#222' }}>Upcoming College Events</h2>
                        {loading ? (
                            <p style={{ color: '#888' }}>Loading upcoming events...</p>
                        ) : upcomingEvents.length === 0 ? (
                            <p style={{ color: '#999' }}>No upcoming events.</p>
                        ) : (
                            upcomingEvents.map((event) => (
                                <div
                                    key={event.id}
                                    className="event-card"
                                    style={{
                                        backgroundColor: '#f9fafb',
                                        borderRadius: '8px',
                                        padding: '1rem',
                                        marginBottom: '1rem',
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center',
                                        boxShadow: 'inset 0 0 5px rgba(0,0,0,0.05)',
                                    }}
                                >
                                    <div>
                                        <div style={{ fontWeight: '700', fontSize: '1.1rem', color: '#222' }}>{event.title}</div>
                                        <div style={{ color: '#555', fontSize: '0.9rem' }}>
                                            {event.date} • {event.time}
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </section>
                </div>
            </div>
        </div>
    );
}


export default StudentOverview;
