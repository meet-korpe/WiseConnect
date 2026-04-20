import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AlumniSidebar from './AlumniSidebar';
import AnimatedBackground from '../logins/AnimatedBackground';
import { useToast } from '../dashboards/ToastProvider';
import './styles/events.css';

const AlumniEvents = () => {
    const navigate = useNavigate();
    const { showToast } = useToast();

    const [loading, setLoading] = useState(true);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [events, setEvents] = useState([]);

    // Session validation and fetch invited events
    useEffect(() => {
        fetch('/check-session', { method: 'GET', credentials: 'include' })
            .then(res => res.json())
            .then(data => {
                if (data.sessionData && data.sessionData.isAlumni && data.sessionData.userType === 'alumni') {
                    setIsAuthenticated(true);
                    return fetch('/alumni/get-invited-events', { method: 'GET', credentials: 'include' });
                } else {
                    navigate('/alumni-login');
                    return Promise.reject('Not authenticated');
                }
            })
            .then(res => res.json())
            .then(data => {
                if (data && Array.isArray(data.events)) {
                    setEvents(data.events);
                } else {
                    showToast('Failed to load events', 'error');
                }
            })
            .catch(err => {
                if (err !== 'Not authenticated') {
                    console.error('Failed to load events:', err);
                    showToast('Failed to load events', 'error');
                }
            })
            .finally(() => setLoading(false));
    }, [navigate, showToast]);

    if (loading) {
        return (
            <div className="page-content flex-center" style={{ height: '100vh' }}>
                <div>Loading events...</div>
            </div>
        );
    }

    if (!isAuthenticated) return null;

    return (
        <div className="page-content">
            <AlumniSidebar />
            <AnimatedBackground userType="alumni" />
            <div className="flex-1 bg-gray-50 min-h-screen" style={{padding: '3rem'}}>
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-4xl font-bold text-gray-900">Events</h1>
                </div>
                {events.length === 0 ? (
                    <p>No events you are invited to.</p>
                ) : (
                    <div className="events-grid">
                        {events.map(ev => (
                            <div key={ev._id} className="event-card-md">
                                {/* Display event details similarly to your student events page */}
                                <div className="event-body" style={{ padding: '1.5rem' }}>
                                    <div className="event-header" style={{ display: 'flex', justifyContent: 'space-between' }}>
                                        <div className="event-title" style={{ fontSize: '1.25rem', fontWeight: 600 }}>
                                            {ev.title}
                                        </div>
                                        <span className="chip" style={{ /* your styling */ }}>
                                            {ev.status}
                                        </span>
                                    </div>
                                    <p>{new Date(ev.startDate).toLocaleDateString('en-IN')} • {ev.startTime} - {ev.endTime || 'N/A'}</p>
                                    <p>{ev.description}</p>
                                    <div>
                                        <p><b>Organizer:</b> {ev.organizer}</p>
                                        <p><b>Category:</b> {ev.category}</p>
                                        <p><b>Venue:</b> {ev.venue || 'TBD'}</p>
                                        <p><b>Mode:</b> {ev.locationType}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default AlumniEvents;
