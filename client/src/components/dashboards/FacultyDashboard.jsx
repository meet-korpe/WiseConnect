import React, { useState, useEffect } from "react";
import SideBar from '../faculty/FacultySidebar.jsx';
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
                if (data.sessionData && data.sessionData.isFaculty && data.sessionData.userType === 'faculty') {
                    setIsAuthenticated(true);
                } else {
                    navigate('/faculty-login'); // redirect if no session
                }
            })
            .catch(() => navigate('/faculty-login')) // redirect on error too
            .finally(() => setLoading(false));
    }, [navigate]);


    return (
        <div className="faculty-dashboard">

            <div className="page-content" style={{ display: 'flex', height: '100vh' }}>
                <SideBar />

                <AnimatedBackground userType="faculty" />
                <div className="welcome-page" style={{ flex: 1, padding: '20px' }}>
                    <h1>Welcome to Faculty Dashboard</h1>
                    <p>Select a module from the sidebar to get started.</p>
                </div>
            </div>
        </div>
    );
};

export default FacultyDashboard;
