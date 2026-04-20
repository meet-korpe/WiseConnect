import React, { useEffect, useRef, useState } from 'react';
import { useToast } from "./toast/ToastProvider.jsx";
import './styles/profile.css';
import Sidebar from './FacultySidebar.jsx';
import { useNavigate } from 'react-router-dom';
import AnimatedBackground from '../logins/AnimatedBackground';
import apiFetch from '../../api';

const TabButton = ({ id, active, onClick, children }) => (
  <button
    type="button"
    className={`fp-tab ${active === id ? 'active' : ''}`}
    onClick={() => onClick(id)}
  >
    {children}
  </button>
);

const SectionHeader = ({ title, onEdit, isEditing }) => (
  <div className="fp-section-header">
    <h3>{title}</h3>
    <button type="button" className="fp-edit" onClick={onEdit}>
      {isEditing ? 'Save' : 'Edit'}
    </button>
  </div>
);

const TextInput = ({
  label,
  value,
  onChange,
  placeholder,
  type = 'text',
  pattern,
  required,
  maxLength,
}) => (
  <label className="fp-field">
    <span className="fp-label">{label}</span>
    <input
      className="fp-input"
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      pattern={pattern}
      required={required}
      maxLength={maxLength}
    />
  </label>
);

const LinkInput = ({ label, value, onChange, placeholder }) => (
  <TextInput
    label={label}
    value={value}
    onChange={onChange}
    placeholder={placeholder}
    type="url"
    pattern="https?://.+"
  />
);

const FacultyProfile = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    linkedin: '',
    github: '',
    researchProfile: '',
    website: '',
    roleTitle: '',
    roleDept: '',
    roleFocus: '',
    roleSummary: '',
    skills: [],
    currentMentees: '',
    totalInterns: '',
    mentorRating: '',
    successRate: '',
  });

  const [experienceForm, setExperienceForm] = useState([]);

  const [activeTab, setActiveTab] = useState('overview');
  const [editing, setEditing] = useState({
    role: false,
    personal: false,
    experience: false,
    mentorship: false,
    skills: false,
    links: false,
  });

  const refs = {
    overview: useRef(null),
    experience: useRef(null),
    mentorship: useRef(null),
    research: useRef(null),
    admin: useRef(null),
  };

  const scrollTo = (key) => {
    setActiveTab(key);
    const target = refs[key]?.current;
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const isNonEmpty = (v) => String(v || '').trim().length > 0;
  const isEmail = (v) => /.+@.+\..+/.test(String(v || ''));
  const isPhone = (v) => /^[+0-9 ()-]{7,}$/.test(String(v || ''));
  const isUrl = (v) => /^https?:\/\/.+/.test(String(v || ''));

  const toggleEdit = (key) => {
    setEditing((prev) => {
      const willSave = prev[key] === true;
      if (willSave) {
        let ok = true;
        if (key === 'personal') {
          if (!isNonEmpty(form.firstName)) {
            toast({ title: 'First name is required', variant: 'destructive' });
            ok = false;
          } else if (!isNonEmpty(form.lastName)) {
            toast({ title: 'Last name is required', variant: 'destructive' });
            ok = false;
          } else if (!isEmail(form.email)) {
            toast({ title: 'Enter a valid email address', variant: 'destructive' });
            ok = false;
          } else if (form.phone && !isPhone(form.phone)) {
            toast({ title: 'Enter a valid phone number', variant: 'destructive' });
            ok = false;
          }
        }
        if (!ok) return prev;
        toast({ title: 'Saved', description: `${key[0].toUpperCase() + key.slice(1)} updated` });
      }
      return { ...prev, [key]: !prev[key] };
    });
  };

  useEffect(() => {
    apiFetch('/check-session', {
      method: 'GET'
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.sessionData && data.sessionData.isFaculty && data.sessionData.userType === 'faculty') {
          setIsAuthenticated(true);
          const facultyId = data.sessionData.facultyId;

          fetch(`/faculty/profile/${facultyId}`, {
            credentials: 'include',
          })
            .then((res) => res.json())
            .then((profileData) => {
              setForm({
                firstName: profileData.firstName || 'N/A',
                lastName: profileData.lastName || 'N/A',
                email: profileData.email || 'N/A',
                phone: profileData.phone || 'N/A',
                linkedin: profileData.links?.linkedin || 'N/A',
                github: profileData.links?.github || 'N/A',
                researchProfile: profileData.links?.researchProfile || 'N/A',
                website: profileData.links?.website || 'N/A',
                roleTitle: profileData.adminRole?.roleTitle || 'N/A',
                roleDept: profileData.adminRole?.roleDept || 'N/A',
                roleFocus: profileData.adminRole?.roleFocus || 'N/A',
                roleSummary: profileData.adminRole?.roleSummary || 'N/A',
                skills: Array.isArray(profileData.skills) ? profileData.skills : [],
                currentMentees: profileData.mentorship?.currentMentees || 'N/A',
                totalInterns: profileData.mentorship?.totalInterns || 'N/A',
                mentorRating: profileData.mentorship?.mentorRating || 'N/A',
                successRate: profileData.mentorship?.successRate || 'N/A',
              });
              setExperienceForm(profileData.experience || []);
            })
            .catch(() => toast({ title: 'Failed to load profile data', variant: 'destructive' }));
        } else {
          navigate('/faculty-login');
        }
      })
      .catch(() => navigate('/faculty-login'))
      .finally(() => setLoading(false));
  }, [navigate, toast]);

  const updateExperience = (idx, key) => (val) => {
    setExperienceForm((prev) => prev.map((e, i) => (i === idx ? { ...e, [key]: val } : e)));
  };

  const addExperience = () => {
    setExperienceForm((prev) => [
      ...prev,
      { company: '', title: '', start: '', end: '', location: '', summary: '' },
    ]);
    if (!editing.experience) toggleEdit('experience');
  };

  const removeExperience = (idx) => {
    setExperienceForm((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleExperienceSave = async () => {
    try {
      const res = await fetch('/faculty/post-experience', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          experiences: experienceForm,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast({ title: data.error || 'Failed to save experience', variant: 'destructive' });
        return;
      }
      toast({ title: 'Experience saved', variant: 'success' });
      toggleEdit('experience');
    } catch (error) {
      toast({ title: 'Network/server error', variant: 'destructive' });
    }
  };

  const handleAdminRoleSave = async () => {
    try {
      const adminRolePayload = {
        roleTitle: form.roleTitle,
        roleDept: form.roleDept,
        roleFocus: form.roleFocus,
        roleSummary: form.roleSummary,
      };

      const res = await fetch('/faculty/update-admin-role', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ adminRole: adminRolePayload }),
      });

      const data = await res.json();

      if (!res.ok) {
        toast({
          title: data.error || 'Failed to save administrative role',
          variant: 'destructive',
        });
        return;
      }

      toast({ title: 'Administrative Role saved successfully', variant: 'success' });
      setEditing((prev) => ({ ...prev, role: false }));
    } catch (error) {
      toast({ title: 'Network/server error', variant: 'destructive' });
    }
  };

  const handleSkillsSave = async () => {
    try {
      if (!form.skills || form.skills.length === 0) {
        toast({ title: 'Please enter at least one skill', variant: 'destructive' });
        return;
      }

      const res = await fetch('/faculty/update-skills', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ skills: form.skills }),
      });

      const data = await res.json();

      if (!res.ok) {
        toast({ title: data.error || 'Failed to save skills', variant: 'destructive' });
        return;
      }

      toast({ title: 'Skills saved successfully', variant: 'success' });
      toggleEdit('skills');
    } catch (error) {
      toast({ title: 'Network/server error', variant: 'destructive' });
    }
  };

  const handleLinksSave = async () => {
    try {
      const linksPayload = {
        linkedin: form.linkedin,
        github: form.github,
        researchProfile: form.researchProfile,
        website: form.website,
      };

      // Basic validation (optional)
      const isValidUrl = (url) => !url || /^https?:\/\/.+/.test(url.trim());
      if (
        !isValidUrl(linksPayload.linkedin) ||
        !isValidUrl(linksPayload.github) ||
        !isValidUrl(linksPayload.researchProfile) ||
        !isValidUrl(linksPayload.website)
      ) {
        toast({ title: 'Please enter valid URLs or leave blank.', variant: 'destructive' });
        return;
      }

      const res = await fetch('/faculty/update-links', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ links: linksPayload }),
      });
      const data = await res.json();

      if (!res.ok) {
        toast({ title: data.error || 'Failed to save links', variant: 'destructive' });
        return;
      }

      toast({ title: 'Links saved successfully', variant: 'success' });
      toggleEdit('links'); // exit edit mode
    } catch (error) {
      toast({ title: 'Network/server error', variant: 'destructive' });
    }
  };


  const update = (key) => (val) => setForm((prev) => ({ ...prev, [key]: val }));

  // Scroll to top button visibility
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 200);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const goTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!isAuthenticated) {
    return null; // or redirect handled above
  }

  return (
    <div className="fp-page">
      <Sidebar/>
      <AnimatedBackground userType="faculty" />
      <div className="fp-main-content">
        <div className="fp-header">
          <div className="fp-user">
            <div className="fp-avatar">{form.firstName?.[0]}{form.lastName?.[0]}</div>
            <div className="fp-user-meta">
              <h1>{form.firstName} {form.lastName}</h1>
              <p>{'Faculty Coordinator'}</p>
            </div>
          </div>

          <div className="fp-tabs">
            <TabButton id="overview" active={activeTab} onClick={scrollTo}>
              Profile Overview
            </TabButton>
            <TabButton id="experience" active={activeTab} onClick={scrollTo}>
              Professional Experience
            </TabButton>
            <TabButton id="mentorship" active={activeTab} onClick={scrollTo}>
              Mentorship
            </TabButton>
            <TabButton id="research" active={activeTab} onClick={scrollTo}>
              Research & Publications
            </TabButton>
            <TabButton id="admin" active={activeTab} onClick={scrollTo}>
              Administrative
            </TabButton>
          </div>
        </div>

        <div className="fp-content">
          {/* Administrative Role */}
          <section className="fp-section" ref={refs.admin}>
            <SectionHeader
              title="Administrative Role"
              isEditing={editing.role}
              onEdit={() => {
                if (editing.role) {
                  handleAdminRoleSave();
                } else {
                  toggleEdit('role');
                }
              }}
            />

            {editing.role ? (
              <div className="fp-grid">
                <TextInput
                  label="Role Title"
                  value={form.roleTitle}
                  onChange={update('roleTitle')}
                  placeholder="e.g., Faculty Coordinator"
                />
                <TextInput
                  label="Department"
                  value={form.roleDept}
                  onChange={update('roleDept')}
                  placeholder="Department"
                />
                <TextInput
                  label="Focus Area"
                  value={form.roleFocus}
                  onChange={update('roleFocus')}
                  placeholder="Primary Focus"
                />
                <label className="fp-field" style={{ gridColumn: '1 / -1' }}>
                  <span className="fp-label">Role Summary</span>
                  <textarea
                    className="fp-textarea"
                    value={form.roleSummary}
                    onChange={(e) => update('roleSummary')(e.target.value)}
                  />
                </label>
              </div>
            ) : (
              <div className="fp-role-banner">
                <strong>{form.roleTitle}</strong>
                <p>{form.roleSummary}</p>
              </div>
            )}
          </section>

          {/* Personal Information */}
          <section className="fp-section" ref={refs.overview}>
            <div className="fp-section-header">
              <h3>{'Personal Information'}</h3>
            </div>
            <div className="fp-grid">
              <>
                <div className="fp-field">
                  <span className="fp-label">First Name</span>
                  <div className="fp-read">{form.firstName}</div>
                </div>
                <div className="fp-field">
                  <span className="fp-label">Last Name</span>
                  <div className="fp-read">{form.lastName}</div>
                </div>
                <div className="fp-field">
                  <span className="fp-label">Email Address</span>
                  <div className="fp-read">{form.email}</div>
                </div>
                <div className="fp-field">
                  <span className="fp-label">Phone Number</span>
                  <div className="fp-read">{form.phone}</div>
                </div>
              </>
            </div>
          </section>

          {/* Professional Experience */}
          <section className="fp-section" ref={refs.experience}>
            <SectionHeader
              title="Professional Experience"
              isEditing={editing.experience}
              onEdit={() => {
                if (editing.experience) {
                  handleExperienceSave();
                } else {
                  toggleEdit('experience');
                }
              }}
            />

            <div className="fp-experiences">
              {editing.experience ? (
                experienceForm.map((exp, idx) => (
                  <div key={idx}>
                    <TextInput
                      label="Title"
                      value={exp.title}
                      onChange={updateExperience(idx, 'title')}
                    />
                    <TextInput
                      label="Company"
                      value={exp.company}
                      onChange={updateExperience(idx, 'company')}
                    />
                    <TextInput
                      label="Start"
                      value={exp.start}
                      onChange={updateExperience(idx, 'start')}
                    />
                    <TextInput
                      label="End"
                      value={exp.end}
                      onChange={updateExperience(idx, 'end')}
                    />
                    <TextInput
                      label="Location"
                      value={exp.location}
                      onChange={updateExperience(idx, 'location')}
                    />
                    <label className="fp-field" style={{ gridColumn: '1 / -1' }}>
                      <span className="fp-label">Summary</span>
                      <textarea
                        className="fp-textarea"
                        value={exp.summary}
                        onChange={(e) =>
                          updateExperience(idx, 'summary')(e.target.value)
                        }
                      />
                    </label>
                    <button
                      type="button"
                      className="fp-small-btn danger"
                      onClick={() => removeExperience(idx)}
                    >
                      Remove
                    </button>
                    {idx < experienceForm.length - 1 && (
                      <hr className="fp-exp-divider" />
                    )}
                  </div>
                ))
              ) : (
                experienceForm.map((exp, idx) => (
                  <div key={idx} className="fp-exp-item">
                    <div className="fp-exp-title">
                      {exp.title} — {exp.company}
                    </div>
                    <div className="fp-exp-meta">
                      {exp.start} – {exp.end} • {exp.location}
                    </div>
                    <p>{exp.summary}</p>
                    {idx < experienceForm.length - 1 && (
                      <hr className="fp-exp-divider" />
                    )}
                  </div>
                ))
              )}
              <div className="fp-add-wrap">
                <button
                  type="button"
                  className="fp-add-btn"
                  onClick={addExperience}
                >
                  + Add Experience
                </button>
              </div>
            </div>
          </section>

          {/* Mentorship & Teaching */}
          <section className="fp-section" ref={refs.mentorship}>
            <SectionHeader
              title="Mentorship & Teaching"
              isEditing={editing.mentorship}
              onEdit={() => toggleEdit('mentorship')}
            />
            {editing.mentorship ? (
              <div className="fp-grid">
                <TextInput
                  label="Current Mentees"
                  value={form.currentMentees || ''}
                  onChange={update('currentMentees')}
                  type="number"
                />
                <TextInput
                  label="Total Interns"
                  value={form.totalInterns || ''}
                  onChange={update('totalInterns')}
                  type="number"
                />
                <TextInput
                  label="Mentor Rating"
                  value={form.mentorRating || ''}
                  onChange={update('mentorRating')}
                  type="number"
                  step="0.1"
                />
                <TextInput
                  label="Success Rate"
                  value={form.successRate || ''}
                  onChange={update('successRate')}
                />
              </div>
            ) : (
              <div className="fp-stats">
                <div className="fp-stat">
                  <div className="fp-stat-value">{form.currentMentees || 0}</div>
                  <div className="fp-stat-label">Current Mentees</div>
                </div>
                <div className="fp-stat">
                  <div className="fp-stat-value">{form.totalInterns || 0}</div>
                  <div className="fp-stat-label">Total Interns</div>
                </div>
                <div className="fp-stat">
                  <div className="fp-stat-value">{form.mentorRating || 0}</div>
                  <div className="fp-stat-label">Mentor Rating</div>
                </div>
                <div className="fp-stat">
                  <div className="fp-stat-value">{form.successRate || '0%'}</div>
                  <div className="fp-stat-label">Success Rate</div>
                </div>
              </div>
            )}
          </section>

          {/* Skills & Expertise */}
          <section className="fp-section" ref={refs.research}>
            <SectionHeader
              title="Skills & Expertise"
              isEditing={editing.skills}
              onEdit={() => {
                if (editing.skills) {
                  handleSkillsSave();
                } else {
                  toggleEdit('skills');
                }
              }}
            />
            {editing.skills ? (
              <label className="fp-field">
                <span className="fp-label">Skills (comma separated)</span>
                <textarea
                  className="fp-textarea"
                  value={form.skills ? form.skills.join(', ') : ''}
                  onChange={(e) => update('skills')(e.target.value.split(',').map((s) => s.trim()))}
                  placeholder="e.g., Python, React, Node.js"
                />
              </label>
            ) : (
              <div className="fp-tags">
                {form.skills && form.skills.length > 0 ? (
                  form.skills.map((tag) => <span key={tag} className="fp-chip">{tag}</span>)
                ) : (
                  <span>No skills listed</span>
                )}
              </div>
            )}
          </section>

          {/* Social Media & Links */}
          <section className="fp-section">
            <SectionHeader
              title="Social Media & Links"
              isEditing={editing.links}
              onEdit={() => {
                if (editing.links) {
                  handleLinksSave();
                } else {
                  toggleEdit('links');
                }
              }}
            />

            <div className="fp-grid">
              {editing.links ? (
                <>
                  <LinkInput
                    label="LinkedIn Profile"
                    value={form.linkedin}
                    onChange={update('linkedin')}
                    placeholder="https://linkedin.com/in/username"
                  />
                  <LinkInput
                    label="GitHub Profile"
                    value={form.github}
                    onChange={update('github')}
                    placeholder="https://github.com/username"
                  />
                  <LinkInput
                    label="Research Profile"
                    value={form.researchProfile}
                    onChange={update('researchProfile')}
                    placeholder="https://scholar.google.com/citations?user=..."
                  />
                  <LinkInput
                    label="Personal Website"
                    value={form.website}
                    onChange={update('website')}
                    placeholder="https://your-site.com"
                  />
                </>
              ) : (
                <>
                  <div className="fp-field">
                    <span className="fp-label">LinkedIn Profile</span>
                    <div className="fp-read">{form.linkedin}</div>
                  </div>
                  <div className="fp-field">
                    <span className="fp-label">GitHub Profile</span>
                    <div className="fp-read">{form.github}</div>
                  </div>
                  <div className="fp-field">
                    <span className="fp-label">Research Profile</span>
                    <div className="fp-read">{form.researchProfile}</div>
                  </div>
                  <div className="fp-field">
                    <span className="fp-label">Personal Website</span>
                    <div className="fp-read">{form.website}</div>
                  </div>
                </>
              )}
            </div>
            <div className="fp-link-hint">Only valid links (http/https) are accepted. We prevent non-URL input for these fields.</div>
          </section>
        </div>

        <button aria-label="Back to top" className={`fp-scrolltop ${showTop ? 'show' : ''}`} onClick={goTop}>
          ↑
        </button>
      </div>
    </div>
  );
};

export default FacultyProfile;
