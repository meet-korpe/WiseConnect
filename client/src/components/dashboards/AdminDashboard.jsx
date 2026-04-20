import React, { useState, useEffect } from "react";
import AdminSidebar from '../admin/AdminSidebar'
import '../faculty/styles/dashboard.css';
import { useNavigate } from "react-router-dom";
import AnimatedBackground from '../logins/AnimatedBackground';
import apiFetch from '../../api';

const FacultyDashboard = () => {
    const [loading, setLoading] = useState(true);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const navigate = useNavigate();


    useEffect(() => {
        apiFetch('/check-session', {
            method: 'GET'
        })
            .then(res => res.json())
            .then(data => {
                if (data.sessionData && data.sessionData.isAdmin && data.sessionData.userType === 'admin') {
                    setIsAuthenticated(true);
                } else {
                    navigate('/admin-login'); // redirect if no session
                }
            })
            .catch(() => navigate('/admin-login')) // redirect on error too
            .finally(() => setLoading(false));
    }, [navigate]);


    return (
        <div className="faculty-dashboard">

            <div className="page-content" style={{ display: 'flex', height: '100vh' }}>
                <AdminSidebar />

                <AnimatedBackground userType="admin" />
                <div className="welcome-page" style={{ flex: 1, padding: '20px' }}>
                    <h1>Welcome to Admin Dashboard</h1>
                    <p>Select a module from the sidebar to get started.</p>
                </div>
            </div>
        </div>
    );
};

export default FacultyDashboard;
