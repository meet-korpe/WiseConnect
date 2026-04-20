import React, { useState, useEffect } from "react";
import SideBar from '../student/StudentSidebar.jsx';
import '../student/styles/dashboard.css';
import { useNavigate } from "react-router-dom";
import AnimatedBackground from '../logins/AnimatedBackground.jsx';

const FacultyDashboard = () => {
    const [loading, setLoading] = useState(true);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const navigate = useNavigate();



    return (
        <div className="student-dashboard">

            <div className="page-content" style={{ display: 'flex', height: '100vh' }}>
                <SideBar />
                <AnimatedBackground userType="student"/>
                <div className="welcome-page" style={{ flex: 1, padding: '20px' }}>
                    <h1>Welcome to Student Dashboard</h1>
                    <p>Select a module from the sidebar to get started.</p>
                </div>
            </div>
        </div>
    );
};

export default FacultyDashboard;
