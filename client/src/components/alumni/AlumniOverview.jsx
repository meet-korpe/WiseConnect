import React, { useState, useEffect } from "react";
import AlumniSidebar from './AlumniSidebar';
import AnimatedBackground from "../logins/AnimatedBackground";
import { useNavigate } from "react-router-dom";
import { useToast } from "../dashboards/ToastProvider.jsx";
import apiFetch from '../../api';

// Simple icon components
const Users = ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
    </svg>
);

const Calendar = ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
);

const ChevronRight = ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
    </svg>
);

function AlumniOverview() {

    const [kpis, setKpis] = useState([
        { label: "Students Mentored", value: 0 },
        { label: "Pending Requests", value: 0 },
        { label: "Events Hosted", value: 0 },
    ]);
    const [recent, setRecent] = useState([]);
    const [upcoming, setUpcoming] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const navigate = useNavigate();
    const { showToast } = useToast();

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

    useEffect(() => {
        const fetchDashboardSummary = async () => {
            try {
                const res = await fetch('/alumni/dashboard-summary', { credentials: 'include' });
                if (!res.ok) throw new Error('Failed to fetch dashboard summary');
                const data = await res.json();
                setKpis([
                    { label: "Students Mentored", value: data.studentsMentored || 0 },
                    { label: "Pending Requests", value: data.pendingRequests || 0 },
                    { label: "Events Hosted", value: data.eventsHosted || 0 },
                ]);
            } catch (err) {
                console.error(err);
            }
        };

        const fetchRecentActivities = async () => {
            try {
                const res = await fetch('/alumni/mentorship-requests', { credentials: 'include' });
                if (!res.ok) throw new Error('Failed to fetch recent mentorship requests');
                const data = await res.json();
                setRecent(data.requests || []);
            } catch (err) {
                console.error(err);
            }
        };

        const fetchUpcomingEvents = async () => {
            try {
                const res = await fetch('/alumni/upcoming-events', { credentials: 'include' });
                if (!res.ok) throw new Error('Failed to fetch upcoming events');
                const data = await res.json();
                setUpcoming(data.events || []);
            } catch (err) {
                console.error(err);
            }
        };

        Promise.all([fetchDashboardSummary(), fetchRecentActivities(), fetchUpcomingEvents()])
            .finally(() => setLoading(false));

    }, []);

    return (
        <div className="flex">
            <AlumniSidebar />
            <AnimatedBackground userType="alumni" />

            <div className="flex-1 p-8 bg-gray-50 min-h-screen">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">Alumni Dashboard</h1>
                    <p className="text-gray-600 mt-2">Connect with students and give back to your community</p>
                </div>

                <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {kpis.map(kpi => (
                        <div key={kpi.label} className="bg-white rounded-2xl p-6 shadow-sm">
                            <div className="text-sm text-gray-600 mb-2">{kpi.label}</div>
                            <div className="text-3xl font-bold">{kpi.value}</div>
                        </div>
                    ))}
                </div>

                <div className="mt-6 grid gap-6 lg:grid-cols-3">
                    <div className="bg-white rounded-2xl p-6 shadow-sm lg:col-span-2">
                        <div className="flex items-center gap-2 mb-4">
                            <Users className="h-4 w-4 text-gray-700" />
                            <h3 className="text-lg font-semibold">Recent Student Activity</h3>
                        </div>
                        {loading ? (
                            <p className="text-gray-500">Loading...</p>
                        ) : recent.length === 0 ? (
                            <p className="text-gray-500">No recent mentorship requests.</p>
                        ) : (
                            <div className="space-y-4">
                                {recent.map((r, idx) => (
                                    <div key={idx} className="flex items-start gap-3">
                                        <div className="h-9 w-9 rounded-full bg-amber-100 flex items-center justify-center text-amber-700 font-medium text-sm select-none">
                                            {r.who || r.studentInitials || "NA"}
                                        </div>
                                        <div className="flex-1">
                                            <div className="text-sm">
                                                <span className="font-medium">{r.name || r.studentName}</span>
                                                <span className="text-gray-600"> {r.text || "sent you a mentorship request"} </span>
                                            </div>
                                            <div className="text-xs text-gray-500 mt-0.5">{r.time || r.sentAt}</div>
                                        </div>
                                        <ChevronRight className="h-4 w-4 text-gray-400" />
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className="bg-white rounded-2xl p-6 shadow-sm">
                        <div className="flex items-center gap-2 mb-2">
                            <Calendar className="h-4 w-4 text-gray-700" />
                            <h3 className="text-lg font-semibold">Upcoming Events</h3>
                        </div>
                        <p className="text-sm text-gray-600 mb-4">Events you're hosting or invited to</p>
                        {loading ? (
                            <p className="text-gray-500">Loading...</p>
                        ) : upcoming.length === 0 ? (
                            <p className="text-gray-500">No upcoming events.</p>
                        ) : (
                            <div className="space-y-4">
                                {upcoming.map((e, i) => (
                                    <div key={i} className="rounded-xl border p-4">
                                        <div className="font-medium">{e.title}</div>
                                        <div className="text-sm text-gray-600 mb-1">for {e.mentee || "Students"}</div>
                                        <div className="text-sm text-gray-600">{e.date} • {e.time}</div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default AlumniOverview;
