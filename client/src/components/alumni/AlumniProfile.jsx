import React, { useState, useEffect } from "react";
import { useToast } from '../dashboards/ToastProvider';
import { useNavigate } from 'react-router-dom';
import {
    Edit2,
    Mail,
    Phone,
    Calendar,
    MapPin,
    GraduationCap,
    Briefcase,
    Award,
    Building,
    Link as LinkIcon,
    Linkedin,
    Github,
    Globe,
    Twitter,
    CheckCircle,
    Settings,
} from "lucide-react";
import "./styles/profile.css";
import AnimatedBackground from "../logins/AnimatedBackground";
import Sidebar from './AlumniSidebar';
import apiFetch from '../../api';

function AlumniProfile() {
    const navigate = useNavigate();
    const { showToast } = useToast();
    const [loading, setLoading] = useState(true);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [profileData, setProfileData] = useState({
        personal: {
            firstName: "",
            lastName: "",
            email: "",
            phone: "",
            dateOfBirth: "",
            gender: "",
            nationality: "",
            address: ""
        },
        academic: {
            graduationYear: "",
            degree: "",
            minor: "",
            university: "",
            gpa: ""
        },
        professional: {
            currentRole: "",
            company: "",
            location: "",
            yearsOfExperience: "",
            industry: "",
            linkedIn: "",
            portfolio: ""
        },
        skills: {
            programming: [],
            technical: [],
            soft: []
        },
        projects: [],
        mentorship: {
            status: "",
            menteesCount: 0,
            specialties: []
        },
        socialMedia: {
            linkedIn: "",
            github: "",
            portfolio: "",
            twitter: ""
        }
    });

    const handleEdit = () => {
        setIsEditing(!isEditing);
    };

    const handleSave = async () => {
        try {
            // Prepare a flat structure as expected by backend
            const payload = {
                ...profileData.personal,
                academic: profileData.academic,
                professional: profileData.professional,
                skills: profileData.skills,
                projects: profileData.projects,
                mentorship: profileData.mentorship,
                links: profileData.socialMedia // backend uses "links"
            };

            const res = await fetch('/alumni/update-profile', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'include',
                body: JSON.stringify(payload)
            });

            const data = await res.json();
            if (res.ok && data.success) {
                alert("Profile saved!");
                setIsEditing(false);
                // Optionally re-fetch profile...
            } else {
                alert("Error: " + (data.error || "Could not update profile"));
            }
        } catch (err) {
            alert("Server/network error during save.");
        }
    };


    const handleInputChange = (section, field, value) => {
        setProfileData((prev) => ({
            ...prev,
            [section]: {
                ...prev[section],
                [field]: value,
            },
        }));
    };
    const handleSkillChange = (type, idx, value) => {
        setProfileData(prev => ({
            ...prev,
            skills: {
                ...prev.skills,
                [type]: prev.skills[type].map((s, i) => (i === idx ? value : s))
            }
        }));
    };

    const handleSkillAddBox = (type) => {
        setProfileData(prev => ({
            ...prev,
            skills: {
                ...prev.skills,
                [type]: [...prev.skills[type], ""]
            }
        }));
    };

    const handleSkillRemoveBox = (type, idx) => {
        setProfileData(prev => ({
            ...prev,
            skills: {
                ...prev.skills,
                [type]: prev.skills[type].filter((_, i) => i !== idx)
            }
        }));
    };


    const handleProjectAdd = () => {
        setProfileData((prev) => ({
            ...prev,
            projects: [
                ...prev.projects,
                {
                    name: "",
                    description: "",
                    tech: [],
                },
            ],
        }));
    };

    const handleProjectRemove = (index) => {
        setProfileData((prev) => ({
            ...prev,
            projects: prev.projects.filter((_, i) => i !== index),
        }));
    };

    const handleProjectChange = (index, field, value) => {
        setProfileData((prev) => ({
            ...prev,
            projects: prev.projects.map((project, i) =>
                i === index ? { ...project, [field]: value } : project
            ),
        }));
    };

    useEffect(() => {
        apiFetch('/check-session', {
            method: 'GET'
        })
            .then(res => res.json())
            .then(data => {
                if (data.sessionData && data.sessionData.isAlumni && data.sessionData.userType === 'alumni') {
                    setIsAuthenticated(true);
                    return apiFetch('/alumni/getProfile', {
                        method: 'GET',
                        credentials: 'include'
                    });
                } else {
                    navigate('/alumni-login');
                }
            })
            .then(res => res?.json())
            .then(data => {
                if (data.success && data.alumni) {
                    const alumni = data.alumni;
                    // Reshape flat alumni data into your nested frontend state shape
                    const reshapedProfile = {
                        personal: {
                            firstName: alumni.firstName || "",
                            lastName: alumni.lastName || "",
                            email: alumni.email || "",
                            phone: alumni.phone || "",
                            dateOfBirth: alumni.dateOfBirth || "",
                            gender: alumni.gender || "",
                            nationality: alumni.nationality || "",
                            address: alumni.address || ""
                        },
                        academic: alumni.academic || {
                            graduationYear: "",
                            degree: "",
                            minor: "",
                            university: "",
                            gpa: ""
                        },
                        professional: {
                            currentRole: alumni.professional?.currentRole || "",
                            company: alumni.professional?.company || "",
                            location: alumni.professional?.location || "",
                            yearsOfExperience: alumni.professional?.yearsOfExperience || "",
                            industry: alumni.professional?.industry || "",
                            linkedIn: alumni.professional?.linkedIn || "",
                            portfolio: alumni.professional?.portfolio || ""
                        },
                        skills: alumni.skills || { programming: [], technical: [], soft: [] },
                        projects: alumni.projects || [],
                        mentorship: alumni.mentorship || { status: "", menteesCount: 0, specialties: [] },
                        socialMedia: alumni.links || { linkedIn: "", github: "", portfolio: "", twitter: "" }
                    };

                    setProfileData(reshapedProfile);
                }
            })
            .catch((err) => {
                console.error('Error loading profile:', err);
                showToast('Failed to load profile', 'error');
                navigate('/alumni-login');
            })
            .finally(() => setLoading(false));
    }, [navigate, showToast]);




    return (
        <div className="profile-page" style={{ display: 'flex', height: '100vh', maxWidth: 'unset' }}>
            <AnimatedBackground userType="alumni" />
            <Sidebar />
            <div className="profile-container" style={{ marginTop: '3rem', position: 'relative', zIndex: 1 }}>
                {/* Breadcrumbs */}
                <div className="breadcrumbs">
                    <span>Home</span> / <span>Profile</span>
                </div>

                {/* Profile Header */}
                <div className="profile-header">
                    <div className="profile-avatar-section">
                        <div className="avatar-container">
                            <div className="avatar">JS</div>
                            <div className="online-badge">
                                <CheckCircle size={16} />
                            </div>
                        </div>
                        <div className="profile-info">
                            <h1>{profileData.personal.firstName + profileData.personal.lastName}</h1>
                            <p className="profile-title">
                                {profileData.professional.currentRole || ""}
                            </p>
                            <div className="profile-contact">
                                <span>
                                    <Mail size={16} /> {profileData.personal.email}
                                </span>
                                <span>
                                    <Phone size={16} /> {profileData.personal.phone}
                                </span>
                            </div>
                            <div className="profile-affiliations">
                                <span className="affiliation-tag">{profileData.academic.degree}</span>
                                <span className="affiliation-tag">
                                    {profileData.academic.university}
                                </span>
                            </div>
                        </div>
                    </div>
                    <button className="edit-profile-btn" onClick={handleEdit}>
                        <Edit2 size={16} />
                        {isEditing ? "Cancel" : "Edit Profile"}
                    </button>
                </div>

                {/* Information Sections */}
                <div className="profile-sections">
                    {/* Personal Information */}
                    <section className="info-card">
                        <div className="section-header">
                            <h2>Personal Information</h2>
                            {isEditing && (
                                <button className="save-btn" onClick={handleSave}>
                                    Save
                                </button>
                            )}
                        </div>
                        <div className="info-grid">
                            <div className="info-field">
                                <label>First Name</label>
                                <input
                                    type="text"
                                    value={profileData.personal.firstName}
                                    disabled={!isEditing}
                                    onChange={(e) =>
                                        handleInputChange("personal", "firstName", e.target.value)
                                    }
                                />
                            </div>
                            <div className="info-field">
                                <label>Last Name</label>
                                <input
                                    type="text"
                                    value={profileData.personal.lastName}
                                    disabled={!isEditing}
                                    onChange={(e) =>
                                        handleInputChange("personal", "lastName", e.target.value)
                                    }
                                />
                            </div>
                            <div className="info-field">
                                <label>Email Address</label>
                                <input
                                    type="email"
                                    value={profileData.personal.email}
                                    disabled={!isEditing}
                                    onChange={(e) =>
                                        handleInputChange("personal", "email", e.target.value)
                                    }
                                />
                            </div>
                            <div className="info-field">
                                <label>Phone Number</label>
                                <input
                                    type="tel"
                                    value={profileData.personal.phone}
                                    disabled={!isEditing}
                                    onChange={(e) =>
                                        handleInputChange("personal", "phone", e.target.value)
                                    }
                                />
                            </div>
                            <div className="info-field">
                                <label>Date of Birth</label>
                                <input
                                    type="text"
                                    value={profileData.personal.dateOfBirth}
                                    disabled={!isEditing}
                                    onChange={(e) =>
                                        handleInputChange("personal", "dateOfBirth", e.target.value)
                                    }
                                />
                            </div>
                            <div className="info-field">
                                <label>Gender</label>
                                <input
                                    type="text"
                                    value={profileData.personal.gender}
                                    disabled={!isEditing}
                                    onChange={(e) =>
                                        handleInputChange("personal", "gender", e.target.value)
                                    }
                                />
                            </div>
                            <div className="info-field">
                                <label>Nationality</label>
                                <input
                                    type="text"
                                    value={profileData.personal.nationality}
                                    disabled={!isEditing}
                                    onChange={(e) =>
                                        handleInputChange("personal", "nationality", e.target.value)
                                    }
                                />
                            </div>
                            <div className="info-field">
                                <label>Address</label>
                                <input
                                    type="text"
                                    value={profileData.personal.address}
                                    disabled={!isEditing}
                                    onChange={(e) =>
                                        handleInputChange("personal", "address", e.target.value)
                                    }
                                />
                            </div>
                        </div>
                    </section>

                    {/* Academic Information */}
                    <section className="info-card">
                        <div className="section-header">
                            <h2>Academic Information</h2>
                        </div>
                        <div className="info-grid">
                            <div className="info-field">
                                <label>Graduation Year</label>
                                <input
                                    type="text"
                                    value={profileData.academic.graduationYear}
                                    disabled={!isEditing}
                                    onChange={(e) =>
                                        handleInputChange(
                                            "academic",
                                            "graduationYear",
                                            e.target.value
                                        )
                                    }
                                />
                            </div>
                            <div className="info-field">
                                <label>Degree</label>
                                <input
                                    type="text"
                                    value={profileData.academic.degree}
                                    disabled={!isEditing}
                                    onChange={(e) =>
                                        handleInputChange("academic", "degree", e.target.value)
                                    }
                                />
                            </div>
                            <div className="info-field">
                                <label>Minor</label>
                                <input
                                    type="text"
                                    value={profileData.academic.minor}
                                    disabled={!isEditing}
                                    onChange={(e) =>
                                        handleInputChange("academic", "minor", e.target.value)
                                    }
                                />
                            </div>
                            <div className="info-field">
                                <label>University</label>
                                <input
                                    type="text"
                                    value={profileData.academic.university}
                                    disabled={!isEditing}
                                    onChange={(e) =>
                                        handleInputChange("academic", "university", e.target.value)
                                    }
                                />
                            </div>
                            <div className="info-field">
                                <label>GPA</label>
                                <input
                                    type="text"
                                    value={profileData.academic.gpa}
                                    disabled={!isEditing}
                                    onChange={(e) =>
                                        handleInputChange("academic", "gpa", e.target.value)
                                    }
                                />
                            </div>
                        </div>
                    </section>

                    {/* Professional Information */}
                    <section className="info-card">
                        <div className="section-header">
                            <h2>Professional Information</h2>
                        </div>
                        <div className="info-grid">
                            <div className="info-field">
                                <label>Current Role</label>
                                <input
                                    type="text"
                                    value={profileData.professional.currentRole}
                                    disabled={!isEditing}
                                    onChange={(e) =>
                                        handleInputChange(
                                            "professional",
                                            "currentRole",
                                            e.target.value
                                        )
                                    }
                                />
                            </div>
                            <div className="info-field">
                                <label>Company</label>
                                <input
                                    type="text"
                                    value={profileData.professional.company}
                                    disabled={!isEditing}
                                    onChange={(e) =>
                                        handleInputChange("professional", "company", e.target.value)
                                    }
                                />
                            </div>
                            <div className="info-field">
                                <label>Location</label>
                                <input
                                    type="text"
                                    value={profileData.professional.location}
                                    disabled={!isEditing}
                                    onChange={(e) =>
                                        handleInputChange(
                                            "professional",
                                            "location",
                                            e.target.value
                                        )
                                    }
                                />
                            </div>
                            <div className="info-field">
                                <label>Years of Experience</label>
                                <input
                                    type="text"
                                    value={profileData.professional.yearsOfExperience}
                                    disabled={!isEditing}
                                    onChange={(e) =>
                                        handleInputChange(
                                            "professional",
                                            "yearsOfExperience",
                                            e.target.value
                                        )
                                    }
                                />
                            </div>
                            <div className="info-field">
                                <label>Industry</label>
                                <input
                                    type="text"
                                    value={profileData.professional.industry}
                                    disabled={!isEditing}
                                    onChange={(e) =>
                                        handleInputChange(
                                            "professional",
                                            "industry",
                                            e.target.value
                                        )
                                    }
                                />
                            </div>
                        </div>
                    </section>

                    {/* Skills */}
                    <section className="info-card">
                        <div className="section-header">
                            <h2>Skills</h2>
                        </div>
                        <div className="skills-section">
                            {['programming', 'technical', 'soft'].map(type => (
                                <div className="skill-group" key={type}>
                                    <label>{type.charAt(0).toUpperCase() + type.slice(1)} Skills</label>
                                    <div className="skill-tags">
                                        {isEditing ? (
                                            <>
                                                {profileData.skills[type].map((skill, idx) => (
                                                    <span key={idx} style={{ display: 'flex', alignItems: 'center', marginBottom: 8 }}>
                                                        <input
                                                            value={skill}
                                                            onChange={e => handleSkillChange(type, idx, e.target.value)}
                                                            style={{ marginRight: 8 }}
                                                        />
                                                        <button
                                                            type="button"
                                                            onClick={() => handleSkillRemoveBox(type, idx)}
                                                            style={{ marginLeft: 4, color: '#c00', cursor: 'pointer' }}
                                                        >Remove</button>
                                                    </span>
                                                ))}
                                                <button type="button" onClick={() => handleSkillAddBox(type)}>
                                                    Add {type} skill
                                                </button>
                                            </>
                                        ) : (
                                            profileData.skills[type].length > 0 ? (
                                                profileData.skills[type].map((skill, idx) => (
                                                    <span key={idx} className={`skill-tag ${type}`}>
                                                        {skill}
                                                    </span>
                                                ))
                                            ) : (
                                                <span>No skills added</span>
                                            )
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>


                    {/* Projects */}
                    <section className="info-card">
                        <div className="section-header">
                            <h2>Notable Projects</h2>
                        </div>
                        <div className="projects-list">
                            {profileData.projects.map((project, index) => (
                                <div key={index} className="project-item">
                                    {isEditing ? (
                                        <>
                                            <div className="info-field">
                                                <label>Project Name</label>
                                                <input
                                                    type="text"
                                                    value={project.name}
                                                    onChange={(e) =>
                                                        handleProjectChange(index, "name", e.target.value)
                                                    }
                                                    placeholder="Project name"
                                                />
                                            </div>
                                            <div className="info-field">
                                                <label>Description</label>
                                                <textarea
                                                    value={project.description}
                                                    onChange={(e) =>
                                                        handleProjectChange(
                                                            index,
                                                            "description",
                                                            e.target.value
                                                        )
                                                    }
                                                    placeholder="Project description"
                                                    rows={2}
                                                />
                                            </div>
                                            {index > 0 && (
                                                <button
                                                    className="remove-btn"
                                                    onClick={() => handleProjectRemove(index)}
                                                >
                                                    Remove Project
                                                </button>
                                            )}
                                        </>
                                    ) : (
                                        <>
                                            <h3>{project.name}</h3>
                                            <p>{project.description}</p>
                                            <div className="project-tech">
                                                {project.tech.map((tech, i) => (
                                                    <span key={i} className="tech-tag">
                                                        {tech}
                                                    </span>
                                                ))}
                                            </div>
                                        </>
                                    )}
                                </div>
                            ))}
                            {isEditing && (
                                <button className="add-btn" onClick={handleProjectAdd}>
                                    + Add Project
                                </button>
                            )}
                        </div>
                    </section>

                    {/* Mentorship */}
                    <section className="info-card">
                        <div className="section-header">
                            <h2>Mentorship</h2>
                            <span className="status-badge active">Active</span>
                        </div>
                        <div className="mentorship-info">
                            <div className="mentorship-stats">
                                <div className="stat-item">
                                    <h3>{profileData.mentorship.menteesCount}</h3>
                                    <p>Current Mentees</p>
                                </div>
                                <div className="stat-item">
                                    <h3>{profileData.mentorship.specialties.length}</h3>
                                    <p>Specialty Areas</p>
                                </div>
                            </div>
                            <div className="mentorship-areas">
                                <label>Mentorship Specialties</label>
                                <div className="skill-tags">
                                    {profileData.mentorship.specialties.map(
                                        (specialty, index) => (
                                            <span key={index} className="skill-tag specialty">
                                                {specialty}
                                            </span>
                                        )
                                    )}
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Social Media & Links */}
                    <section className="info-card">
                        <div className="section-header">
                            <h2>Social Media & Links</h2>
                        </div>
                        <div className="social-links">
                            <div className="social-link-item">
                                <Linkedin size={20} />
                                {isEditing ? (
                                    <input
                                        type="text"
                                        value={profileData.socialMedia.linkedIn}
                                        onChange={(e) =>
                                            handleInputChange(
                                                "socialMedia",
                                                "linkedIn",
                                                e.target.value
                                            )
                                        }
                                        placeholder="LinkedIn URL"
                                    />
                                ) : (
                                    <span>{profileData.socialMedia.linkedIn}</span>
                                )}
                            </div>
                            <div className="social-link-item">
                                <Github size={20} />
                                {isEditing ? (
                                    <input
                                        type="text"
                                        value={profileData.socialMedia.github}
                                        onChange={(e) =>
                                            handleInputChange("socialMedia", "github", e.target.value)
                                        }
                                        placeholder="GitHub URL"
                                    />
                                ) : (
                                    <span>{profileData.socialMedia.github}</span>
                                )}
                            </div>
                            <div className="social-link-item">
                                <Globe size={20} />
                                {isEditing ? (
                                    <input
                                        type="text"
                                        value={profileData.socialMedia.portfolio}
                                        onChange={(e) =>
                                            handleInputChange(
                                                "socialMedia",
                                                "portfolio",
                                                e.target.value
                                            )
                                        }
                                        placeholder="Portfolio URL"
                                    />
                                ) : (
                                    <span>{profileData.socialMedia.portfolio}</span>
                                )}
                            </div>
                            <div className="social-link-item">
                                <Twitter size={20} />
                                {isEditing ? (
                                    <input
                                        type="text"
                                        value={profileData.socialMedia.twitter}
                                        onChange={(e) =>
                                            handleInputChange(
                                                "socialMedia",
                                                "twitter",
                                                e.target.value
                                            )
                                        }
                                        placeholder="Twitter handle"
                                    />
                                ) : (
                                    <span>{profileData.socialMedia.twitter}</span>
                                )}
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
}

export default AlumniProfile;