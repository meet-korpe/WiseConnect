import React, { useState, useEffect } from "react";
import AdminSidebar from '../admin/AdminSidebar'
import { useNavigate } from "react-router-dom";
import AnimatedBackground from '../logins/AnimatedBackground';
import apiFetch from '../../api';

const AdminStudentList = () => {
    const [loading, setLoading] = useState(true);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [students, setStudents] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        // Check session and authentication
        apiFetch('/check-session', { method: 'GET' })
            .then(res => res.json())
            .then(data => {
                if (data.sessionData && data.sessionData.isAdmin && data.sessionData.userType === 'admin') {
                    setIsAuthenticated(true);
                } else {
                    navigate('/admin-login');
                }
            })
            .catch(() => navigate('/admin-login'))
            .finally(() => setLoading(false));
    }, [navigate]);

    useEffect(() => {
        if (isAuthenticated) {
            fetch('/admin/fetch-all-students', { method: 'GET', credentials: 'include' })
                .then(res => res.json())
                .then(data => {
                    if (Array.isArray(data)) {
                        setStudents(data);
                    }
                })

                .catch(console.error);
        }
    }, [isAuthenticated]);

    if (loading) return <div>Loading...</div>;

    return (
        <div className="faculty-dashboard">
            <div className="page-content" style={{ display: 'flex', height: '100vh' }}>
                <AdminSidebar />
                <AnimatedBackground userType="admin" />
                <div className="welcome-page" style={{
                    flex: 1,
                    padding: '32px',
                    background: 'rgba(255,255,255,0.85)',
                    borderRadius: '16px',
                    margin: '32px',
                    boxShadow: '0 2px 12px rgba(0,0,0,0.13)',
                    justifyContent: 'unset'
                }}>
                    <h2 style={{ marginBottom: '20px', fontWeight: 500, fontSize: '1.6rem', color: '#37517e' }}>Student List</h2>
                    <div style={{ overflowX: 'auto', width: '100%' }}>
                        <table style={{
                            minWidth: '700px', // or more, as you need
                            width: '100%',
                            borderCollapse: 'collapse',
                            background: 'white',
                            borderRadius: '8px',
                            boxShadow: '0 0 6px #dfdfdf'
                        }}>
                            <thead>
                                <tr style={{ background: '#f4f7fc', color: '#37517e' }}>
                                    <th style={{ padding: '12px 8px', fontWeight: 600, borderBottom: '2px solid #eee' }}>Name</th>
                                    <th style={{ padding: '12px 8px', fontWeight: 600, borderBottom: '2px solid #eee' }}>Email</th>
                                    <th style={{ padding: '12px 8px', fontWeight: 600, borderBottom: '2px solid #eee' }}>Phone</th>
                                    <th style={{ padding: '12px 8px', fontWeight: 600, borderBottom: '2px solid #eee' }}>Year</th>
                                    <th style={{ padding: '12px 8px', fontWeight: 600, borderBottom: '2px solid #eee' }}>Major</th>
                                    <th style={{ padding: '12px 8px', fontWeight: 600, borderBottom: '2px solid #eee' }}>Minor</th>
                                    <th style={{ padding: '12px 8px', fontWeight: 600, borderBottom: '2px solid #eee' }}>Graduation</th>
                                </tr>
                            </thead>
                            <tbody>
                                {students.map(student => (
                                    <tr key={student._id} style={{ borderBottom: '1px solid #eee', transition: 'background 0.2s' }}
                                        onMouseEnter={e => e.currentTarget.style.background = '#f0f5fa'}
                                        onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                                    >
                                        <td style={{ padding: '8px' }}>{student.firstName} {student.lastName}</td>
                                        <td style={{ padding: '8px' }}>{student.email}</td>
                                        <td style={{ padding: '8px' }}>{student.phone}</td>
                                        <td style={{ padding: '8px' }}>{student.academic?.year || ''}</td>
                                        <td style={{ padding: '8px' }}>{student.academic?.major || ''}</td>
                                        <td style={{ padding: '8px' }}>{student.academic?.minor || ''}</td>
                                        <td style={{ padding: '8px' }}>{student.academic?.grad || ''}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>


            </div>
        </div>
    );
};

export default AdminStudentList;
