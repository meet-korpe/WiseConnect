import React, { useState, useEffect } from "react";
import AlumniSidebar from './AlumniSidebar';
import AnimatedBackground from "../logins/AnimatedBackground";
import { useNavigate } from "react-router-dom";
import { useToast } from "../dashboards/ToastProvider.jsx";
import apiFetch from '../../api';

function AlumniMentorship() {
    const [loading, setLoading] = useState(true);
    const [pendingRequests, setPendingRequests] = useState([]);
    const [acceptedRequests, setAcceptedRequests] = useState([]);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
        const [processing, setProcessing] = useState([]); // added: track requests being processed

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
            });
    }, [navigate, showToast]);

    useEffect(() => {
        if (!isAuthenticated) return;

        const fetchMentorshipRequests = async () => {
            try {
                const resPending = await fetch('/alumni/all-mentorship-requests?status=pending', { credentials: 'include' });
                const resAccepted = await fetch('/alumni/all-mentorship-requests?status=accepted', { credentials: 'include' });

                if (!resPending.ok || !resAccepted.ok) {
                    throw new Error("Failed to fetch mentorship requests");
                }

                const pendingData = await resPending.json();
                const acceptedData = await resAccepted.json();

                setPendingRequests(pendingData.requests || []);
                setAcceptedRequests(acceptedData.requests || []);
            } catch (error) {
                console.error(error);
                showToast("Error fetching mentorship requests", "error");
            } finally {
                setLoading(false);
            }
        };

        fetchMentorshipRequests();
    }, [isAuthenticated, showToast]);
    const handleAccept = async (requestId) => {
        if (processing.includes(requestId)) return;
        setProcessing(prev => [...prev, requestId]);

        try {
            const res = await fetch(`/alumni/mentorship-requests-action/${requestId}/accept`, {
                method: 'POST',
                credentials: 'include'
            });

            if (!res.ok) {
                const errText = await res.text();
                throw new Error(errText || 'Failed to accept request');
            }

            // Move request from pending to accepted (if present)
            setPendingRequests(prev => {
                const req = prev.find(r => r.id === requestId);
                const updated = prev.filter(r => r.id !== requestId);
                if (req) {
                    setAcceptedRequests(prevAcc => [{ ...req, acceptedAt: new Date().toISOString() }, ...prevAcc]);
                }
                return updated;
            });

            showToast('Mentorship request accepted', 'success');
        } catch (err) {
            console.error(err);
            showToast('Failed to accept request', 'error');
        } finally {
            setProcessing(prev => prev.filter(id => id !== requestId));
        }
    };

    // Reject a mentorship request
    const handleReject = async (requestId) => {
        if (processing.includes(requestId)) return;
        setProcessing(prev => [...prev, requestId]);

        try {
            const res = await fetch(`/alumni/mentorship-requests-action/${requestId}/reject`, {
                method: 'POST',
                credentials: 'include'
            });

            if (!res.ok) {
                const errText = await res.text();
                throw new Error(errText || 'Failed to reject request');
            }

            // Remove request from pending
            setPendingRequests(prev => prev.filter(r => r.id !== requestId));
            showToast('Mentorship request rejected', 'success');
        } catch (err) {
            console.error(err);
            showToast('Failed to reject request', 'error');
        } finally {
            setProcessing(prev => prev.filter(id => id !== requestId));
        }
    };
    return (
        <div className="flex">
            <AlumniSidebar />
            <AnimatedBackground userType="alumni" />

            <div className="flex-1 p-8 bg-gray-50 min-h-screen overflow-auto">
                <h1 className="text-3xl font-bold text-gray-900 mb-8">Alumni Mentorship Requests</h1>

                {loading ? (
                    <div className="text-center text-gray-600">Loading mentorship requests...</div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* Pending Requests */}
                        <section className="bg-white rounded-xl shadow p-6">
                            <h2 className="text-xl font-semibold mb-4 border-b pb-2">Pending Requests</h2>
                            {pendingRequests.length === 0 ? (
                                <p className="text-gray-500">No pending mentorship requests.</p>
                            ) : (
                                <ul className="space-y-4">
                                    {pendingRequests.map((req) => (
                                        <li
                                            key={req.id}
                                            className="p-4 border rounded flex items-center gap-4 hover:shadow"
                                        >
                                            <div className="bg-green-500 text-white font-bold rounded-full h-12 w-12 flex items-center justify-center select-none">
                                                {req.studentInitials || 'NA'}
                                            </div>
                                            <div className="flex flex-col">
                                                <span className="font-semibold text-gray-900">{req.studentName || 'Student'}</span>
                                                <span className="text-gray-600 text-sm">{req.message || 'Requested mentorship'}</span>
                                                <span className="text-gray-400 text-xs mt-1">{new Date(req.sentAt).toLocaleString()}</span>
                                            </div>
                                            {/* Action buttons */}
                                            <div className="ml-auto flex gap-2">
                                                <button
                                                    onClick={() => handleAccept(req.id)}
                                                    disabled={processing.includes(req.id)}
                                                    className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed"
                                                    aria-label={`Accept request from ${req.studentName || 'student'}`}
                                                >
                                                    {processing.includes(req.id) ? 'Processing...' : 'Accept'}
                                                </button>
                                                <button
                                                    onClick={() => handleReject(req.id)}
                                                    disabled={processing.includes(req.id)}
                                                    className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700 disabled:opacity-60 disabled:cursor-not-allowed"
                                                    aria-label={`Reject request from ${req.studentName || 'student'}`}
                                                >
                                                    Reject
                                                </button>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </section>

                        {/* Accepted Requests */}
                        <section className="bg-white rounded-xl shadow p-6">
                            <h2 className="text-xl font-semibold mb-4 border-b pb-2">Accepted Requests</h2>
                            {acceptedRequests.length === 0 ? (
                                <p className="text-gray-500">No accepted mentorships yet.</p>
                            ) : (
                                <ul className="space-y-4">
                                    {acceptedRequests.map((req) => (
                                        <li
                                            key={req.id}
                                            className="p-4 border rounded flex items-center gap-4 hover:shadow"
                                        >
                                            <div className="bg-blue-600 text-white font-bold rounded-full h-12 w-12 flex items-center justify-center select-none">
                                                {req.studentInitials || 'NA'}
                                            </div>
                                            <div className="flex flex-col">
                                                <span className="font-semibold text-gray-900">{req.studentName || 'Student'}</span>
                                                <span className="text-gray-600 text-sm">{req.message || 'Mentorship accepted'}</span>
                                                <span className="text-gray-400 text-xs mt-1">{new Date(req.acceptedAt || req.sentAt).toLocaleString()}</span>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </section>
                    </div>
                )}
            </div>
        </div>
    );
}

export default AlumniMentorship;
