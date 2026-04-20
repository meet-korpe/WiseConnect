import React, { useState, useMemo, useEffect } from "react";
import "./styles/StudentProfile.css";
import Sidebar from "./StudentSidebar";
import AnimatedBackground from '../logins/AnimatedBackground.jsx';
import { useNavigate } from 'react-router-dom';
import { useToast } from '../dashboards/ToastProvider';

const Field = ({ label, value, onChange, readOnly }) => (
    <div className="field">
        <div className="label small muted">{label}</div>
        {readOnly ? (
            <div className="value-box">{value || '-'}</div>
        ) : (
            <input className="input" value={value || ''} onChange={onChange} />
        )}
    </div>
);

const Chip = ({ children }) => (
    <span className="chip chip-light">{children}</span>
);

function StudentProfile() {
    const navigate = useNavigate();
    const { showToast } = useToast();
    const [loading, setLoading] = useState(true);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isSaving, setIsSaving] = useState(false);



    const [editPersonal, setEditPersonal] = useState(false);
    const [editAcademic, setEditAcademic] = useState(false);
    const [editSkills, setEditSkills] = useState(false);
    const [editMentor, setEditMentor] = useState(false);
    const [editSocial, setEditSocial] = useState(false);
    const [editStats, setEditStats] = useState(false);

    const [personal, setPersonal] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
    });

    const [academic, setAcademic] = useState({
        year: "",
        major: "",
        minor: "",
        grad: "",
        hs: "",
        hsGpa: "",
    });

    const [stats, setStats] = useState({
        gpa: "",
        completed: "",
        required: "",
        progress: "",
    });

    const [skills, setSkills] = useState([]);
    const [projects, setProjects] = useState("");

    const projectItems = useMemo(
        () =>
            projects
                .split(/;|\n/)
                .map((p) => p.trim())
                .filter(Boolean),
        [projects]
    );

    const [mentorship, setMentorship] = useState({
        goals: "",
        areas: "",
    });

    const [social, setSocial] = useState({
        linkedin: "",
        github: "",
        portfolio: "",
        twitter: "",
    });

    // Session check and data fetch
    useEffect(() => {
        fetch('/check-session', {
            method: 'GET',
            credentials: 'include'
        })
            .then(res => res.json())
            .then(data => {
                if (data.sessionData && data.sessionData.isStudent && data.sessionData.userType === 'student') {
                    setIsAuthenticated(true);
                    return fetch('/student/profile', {
                        method: 'GET',  
                        credentials: 'include'
                    });
                } else {
                    navigate('/student-login');
                }
            })
            .then(res => res?.json())
            .then(data => {
                if (data && data.success) {
                    const student = data.student;

                    setPersonal({
                        firstName: student.firstName || "",
                        lastName: student.lastName || "",
                        email: student.email || "",
                        phone: student.phone || "",
                    });

                    setAcademic({
                        year: student.academic?.year || "",
                        major: student.academic?.major || "",
                        minor: student.academic?.minor || "",
                        grad: student.academic?.grad || "",
                        hs: student.academic?.hs || "",
                        hsGpa: student.academic?.hsGpa || "",
                    });

                    setStats({
                        gpa: student.progress?.gpa || "",
                        completed: student.progress?.completed || "",
                        required: student.progress?.required || "",
                        progress: student.progress?.progress || "",
                    });

                    setSkills(student.skills || []);
                    setProjects((student.projects || []).join('; '));

                    setMentorship({
                        goals: student.mentorship?.goals || "",
                        areas: student.mentorship?.areas || "",
                    });

                    setSocial({
                        linkedin: student.social?.linkedin || "",
                        github: student.social?.github || "",
                        portfolio: student.social?.portfolio || "",
                        twitter: student.social?.twitter || "",
                    });
                }
            })
            .catch((err) => {
                console.error('Error loading profile:', err);
                showToast('Failed to load profile', 'error');
                navigate('/student-login');
            })
            .finally(() => setLoading(false));
    }, [navigate, showToast]);

    // Save handlers for each section
    const handleSavePersonal = async () => {
        setIsSaving(true);
        try {
            const response = await fetch('/student/update-profile', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'include',
                body: JSON.stringify({ personal })
            });

            const data = await response.json();
            if (response.ok) {
                showToast('Personal information updated', 'success');
                setEditPersonal(false);
            } else {
                showToast(data.error || 'Failed to update', 'error');
            }
        } catch (error) {
            console.error('Error saving personal info:', error);
            showToast('Failed to save changes', 'error');
        } finally {
            setIsSaving(false);
        }
    };

    const handleSaveAcademic = async () => {
        setIsSaving(true);
        try {
            const response = await fetch('/student/update-profile', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'include',
                body: JSON.stringify({ academic })
            });

            const data = await response.json();
            if (response.ok) {
                showToast('Academic information updated', 'success');
                setEditAcademic(false);
            } else {
                showToast(data.error || 'Failed to update', 'error');
            }
        } catch (error) {
            console.error('Error saving academic info:', error);
            showToast('Failed to save changes', 'error');
        } finally {
            setIsSaving(false);
        }
    };

    const handleSaveStats = async () => {
        setIsSaving(true);
        try {
            const response = await fetch('/student/update-profile', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'include',
                body: JSON.stringify({ progress: stats })
            });

            const data = await response.json();
            if (response.ok) {
                showToast('Academic progress updated', 'success');
                setEditStats(false);
            } else {
                showToast(data.error || 'Failed to update', 'error');
            }
        } catch (error) {
            console.error('Error saving stats:', error);
            showToast('Failed to save changes', 'error');
        } finally {
            setIsSaving(false);
        }
    };

    const handleSaveSkills = async () => {
        setIsSaving(true);
        try {
            const projectsArray = projects
                .split(/;|\n/)
                .map(p => p.trim())
                .filter(Boolean);

            const response = await fetch('/student/update-profile', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'include',
                body: JSON.stringify({
                    skills,
                    projects: projectsArray
                })
            });

            const data = await response.json();
            if (response.ok) {
                showToast('Skills & projects updated', 'success');
                setEditSkills(false);
            } else {
                showToast(data.error || 'Failed to update', 'error');
            }
        } catch (error) {
            console.error('Error saving skills:', error);
            showToast('Failed to save changes', 'error');
        } finally {
            setIsSaving(false);
        }
    };

    const handleSaveMentorship = async () => {
        setIsSaving(true);
        try {
            const response = await fetch('/student/update-profile', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'include',
                body: JSON.stringify({ mentorship })
            });

            const data = await response.json();
            if (response.ok) {
                showToast('Mentorship info updated', 'success');
                setEditMentor(false);
            } else {
                showToast(data.error || 'Failed to update', 'error');
            }
        } catch (error) {
            console.error('Error saving mentorship:', error);
            showToast('Failed to save changes', 'error');
        } finally {
            setIsSaving(false);
        }
    };

    const handleSaveSocial = async () => {
        setIsSaving(true);
        try {
            const response = await fetch('/student/update-profile', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'include',
                body: JSON.stringify({ social })
            });

            const data = await response.json();
            if (response.ok) {
                showToast('Social links updated', 'success');
                setEditSocial(false);
            } else {
                showToast(data.error || 'Failed to update', 'error');
            }
        } catch (error) {
            console.error('Error saving social links:', error);
            showToast('Failed to save changes', 'error');
        } finally {
            setIsSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="page-content" style={{ display: 'flex', height: '100vh', alignItems: 'center', justifyContent: 'center' }}>
                <div>Loading profile...</div>
            </div>
        );
    }

    if (!isAuthenticated) {
        return null;
    }

    return (
        <div className="page-content" style={{ display: 'flex', height: '100vh' }}>
            <Sidebar />
            <div style={{ flex: 1, overflow: 'auto', position: 'relative' }}>
                <AnimatedBackground userType="student" />
                <div className="profile-page" style={{ marginTop: '3rem', position: 'relative', zIndex: 1 }}>
                    <div className="profile-header card" style={{justifyContent: 'unset'}}>
                        <div className="avatar-lg">
                            {personal.firstName?.[0]}{personal.lastName?.[0]}
                        </div>
                        <div className="profile-meta">
                            <div className="profile-name">{personal.firstName} {personal.lastName}</div>
                            <div className="muted">{academic.major || 'Student'} • {academic.year || 'Year N/A'}</div>
                        </div>
                    </div>

                    <section className="card">
                        <div className="section-header">
                            <h3 className="section-title">Personal Information</h3>
                            <button
                                className="btn-outline btn-sm"
                                onClick={() => {
                                    if (editPersonal) {
                                        handleSavePersonal();
                                    } else {
                                        setEditPersonal(true);
                                    }
                                }}
                                disabled={isSaving}
                            >
                                {editPersonal ? (isSaving ? "Saving..." : "Save") : "Edit"}
                            </button>
                        </div>
                        <div className="grid-2">
                            <Field
                                label="First Name"
                                value={personal.firstName}
                                onChange={(e) =>
                                    setPersonal({ ...personal, firstName: e.target.value })
                                }
                                readOnly={!editPersonal}
                            />
                            <Field
                                label="Last Name"
                                value={personal.lastName}
                                onChange={(e) =>
                                    setPersonal({ ...personal, lastName: e.target.value })
                                }
                                readOnly={!editPersonal}
                            />
                            <Field
                                label="Email Address"
                                value={personal.email}
                                onChange={(e) =>
                                    setPersonal({ ...personal, email: e.target.value })
                                }
                                readOnly={!editPersonal}
                            />
                            <Field
                                label="Phone Number"
                                value={personal.phone}
                                onChange={(e) =>
                                    setPersonal({ ...personal, phone: e.target.value })
                                }
                                readOnly={!editPersonal}
                            />
                        </div>
                    </section>

                    <section className="card">
                        <div className="section-header">
                            <h3 className="section-title">Academic Information</h3>
                            <button
                                className="btn-outline btn-sm"
                                onClick={() => {
                                    if (editAcademic) {
                                        handleSaveAcademic();
                                    } else {
                                        setEditAcademic(true);
                                    }
                                }}
                                disabled={isSaving}
                            >
                                {editAcademic ? (isSaving ? "Saving..." : "Save") : "Edit"}
                            </button>
                        </div>
                        <div className="grid-2">
                            <Field
                                label="Current Year"
                                value={academic.year}
                                onChange={(e) => setAcademic({ ...academic, year: e.target.value })}
                                readOnly={!editAcademic}
                            />
                            <Field
                                label="Major"
                                value={academic.major}
                                onChange={(e) =>
                                    setAcademic({ ...academic, major: e.target.value })
                                }
                                readOnly={!editAcademic}
                            />
                            <Field
                                label="Minor"
                                value={academic.minor}
                                onChange={(e) =>
                                    setAcademic({ ...academic, minor: e.target.value })
                                }
                                readOnly={!editAcademic}
                            />
                            <Field
                                label="Expected Graduation"
                                value={academic.grad}
                                onChange={(e) => setAcademic({ ...academic, grad: e.target.value })}
                                readOnly={!editAcademic}
                            />
                            <Field
                                label="High School"
                                value={academic.hs}
                                onChange={(e) => setAcademic({ ...academic, hs: e.target.value })}
                                readOnly={!editAcademic}
                            />
                            <Field
                                label="High School GPA"
                                value={academic.hsGpa}
                                onChange={(e) =>
                                    setAcademic({ ...academic, hsGpa: e.target.value })
                                }
                                readOnly={!editAcademic}
                            />
                        </div>
                    </section>

                    <section className="card card-bleed">
                        <div className="section-header">
                            <h3 className="section-title">Academic Progress</h3>
                            <button
                                className="btn-outline btn-sm"
                                onClick={() => {
                                    if (editStats) {
                                        handleSaveStats();
                                    } else {
                                        setEditStats(true);
                                    }
                                }}
                                disabled={isSaving}
                            >
                                {editStats ? (isSaving ? "Saving..." : "Save") : "Edit"}
                            </button>
                        </div>
                        <div className="stats-row">
                            <div className="stat-card">
                                <div className="muted small">Overall GPA</div>
                                {editStats ? (
                                    <input
                                        className="input"
                                        value={stats.gpa}
                                        onChange={(e) => setStats({ ...stats, gpa: e.target.value })}
                                    />
                                ) : (
                                    <div className="stat-number">{stats.gpa || '-'}</div>
                                )}
                            </div>
                            <div className="stat-card">
                                <div className="muted small">Credits Completed</div>
                                {editStats ? (
                                    <input
                                        className="input"
                                        value={stats.completed}
                                        onChange={(e) =>
                                            setStats({ ...stats, completed: e.target.value })
                                        }
                                    />
                                ) : (
                                    <div className="stat-number">{stats.completed || '-'}</div>
                                )}
                            </div>
                            <div className="stat-card">
                                <div className="muted small">Credits Required</div>
                                {editStats ? (
                                    <input
                                        className="input"
                                        value={stats.required}
                                        onChange={(e) =>
                                            setStats({ ...stats, required: e.target.value })
                                        }
                                    />
                                ) : (
                                    <div className="stat-number">{stats.required || '-'}</div>
                                )}
                            </div>
                            <div className="stat-card">
                                <div className="muted small">Degree Progress</div>
                                {editStats ? (
                                    <input
                                        className="input"
                                        value={stats.progress}
                                        onChange={(e) =>
                                            setStats({ ...stats, progress: e.target.value })
                                        }
                                    />
                                ) : (
                                    <div className="stat-number">{stats.progress || '-'}</div>
                                )}
                            </div>
                        </div>
                    </section>

                    <section className="card">
                        <div className="section-header">
                            <h3 className="section-title">Skills & Projects</h3>
                            <button
                                className="btn-outline btn-sm"
                                onClick={() => {
                                    if (editSkills) {
                                        handleSaveSkills();
                                    } else {
                                        setEditSkills(true);
                                    }
                                }}
                                disabled={isSaving}
                            >
                                {editSkills ? (isSaving ? "Saving..." : "Save") : "Edit"}
                            </button>
                        </div>

                        {/* Skills Section */}
                        <div className="field" style={{ marginBottom: '1.5rem' }}>
                            <div className="label small muted">Skills</div>
                            {editSkills ? (
                                <textarea
                                    className="input textarea"
                                    value={skills.join('\n')}
                                    onChange={(e) => {
                                        // Just update the textarea value, don't process yet
                                        const rawText = e.target.value;
                                        // Store as array but preserve the raw newlines
                                        setSkills(rawText.split('\n'));
                                    }}
                                    placeholder="Enter one skill per line (press Enter for new skill)"
                                    rows="5"
                                />
                            ) : (
                                <div className="tag-list push-down">
                                    {skills.filter(s => s.trim()).length > 0 ? (
                                        skills.filter(s => s.trim()).map((s, idx) => (
                                            <Chip key={idx}>{s}</Chip>
                                        ))
                                    ) : (
                                        <div className="muted">No skills added yet</div>
                                    )}
                                </div>
                            )}
                        </div>



                        {/* Projects Section */}
                        <div className="field">
                            <div className="label small muted">Current Projects</div>
                            {editSkills ? (
                                <textarea
                                    className="input textarea"
                                    value={projects}
                                    onChange={(e) => setProjects(e.target.value)}
                                    placeholder="One per line or separate with ';'"
                                    rows="4"
                                />
                            ) : (
                                <div className="project-cards">
                                    {projectItems.length > 0 ? projectItems.map((p, idx) => (
                                        <div key={idx} className="project-card">
                                            <div className="project-title">{p}</div>
                                        </div>
                                    )) : <div className="muted">No projects added yet</div>}
                                </div>
                            )}
                        </div>
                    </section>


                    <section className="card">
                        <div className="section-header">
                            <h3 className="section-title">Mentorship</h3>
                            <button
                                className="btn-outline btn-sm"
                                onClick={() => {
                                    if (editMentor) {
                                        handleSaveMentorship();
                                    } else {
                                        setEditMentor(true);
                                    }
                                }}
                                disabled={isSaving}
                            >
                                {editMentor ? (isSaving ? "Saving..." : "Save") : "Edit"}
                            </button>
                        </div>
                        <div className="grid-2 push-up">
                            <Field
                                label="Mentorship Goals"
                                value={mentorship.goals}
                                onChange={(e) =>
                                    setMentorship({ ...mentorship, goals: e.target.value })
                                }
                                readOnly={!editMentor}
                            />
                            <Field
                                label="Preferred Mentorship Areas"
                                value={mentorship.areas}
                                onChange={(e) =>
                                    setMentorship({ ...mentorship, areas: e.target.value })
                                }
                                readOnly={!editMentor}
                            />
                        </div>
                    </section>

                    <section className="card">
                        <div className="section-header">
                            <h3 className="section-title">Social Media & Links</h3>
                            <button
                                className="btn-outline btn-sm"
                                onClick={() => {
                                    if (editSocial) {
                                        handleSaveSocial();
                                    } else {
                                        setEditSocial(true);
                                    }
                                }}
                                disabled={isSaving}
                            >
                                {editSocial ? (isSaving ? "Saving..." : "Save") : "Edit"}
                            </button>
                        </div>
                        <div className="grid-2">
                            <Field
                                label="LinkedIn"
                                value={social.linkedin}
                                onChange={(e) => setSocial({ ...social, linkedin: e.target.value })}
                                readOnly={!editSocial}
                            />
                            <Field
                                label="GitHub"
                                value={social.github}
                                onChange={(e) => setSocial({ ...social, github: e.target.value })}
                                readOnly={!editSocial}
                            />
                            <Field
                                label="Portfolio"
                                value={social.portfolio}
                                onChange={(e) =>
                                    setSocial({ ...social, portfolio: e.target.value })
                                }
                                readOnly={!editSocial}
                            />
                            <Field
                                label="Twitter/X"
                                value={social.twitter}
                                onChange={(e) => setSocial({ ...social, twitter: e.target.value })}
                                readOnly={!editSocial}
                            />
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
}

export default StudentProfile;
