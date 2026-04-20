import React, { useState, useEffect } from "react";
import { useNavigate } from 'react-router-dom';
import { useToast } from '../dashboards/ToastProvider';
import AnimatedBackground from '../logins/AnimatedBackground';
import AlumniSidebar from './AlumniSidebar';
import apiFetch from '../../api';

// Icon components

const HomeIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
  </svg>
);

const UsersIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
  </svg>
);

const BriefcaseIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0V6a2 2 0 012 2v6a2 2 0 01-2 2H6a2 2 0 01-2-2V8a2 2 0 012-2V6" />
  </svg>
);

const CalendarIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
  </svg>
);

const GraduationCapIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14v7M12 14l-6.16-3.422a12.083 12.083 0 01-.665-6.479A11.952 11.952 0 0112 2.945a11.952 11.952 0 016.824 2.998 12.078 12.078 0 01-.665 6.479L12 14z" />
  </svg>
);

const MessageSquareIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
  </svg>
);

const UserIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
  </svg>
);

const SettingsIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

const LogoutIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
  </svg>
);

const ClockIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);


export default function AlumniDashboard() {
   const navigate = useNavigate();
  const { showToast } = useToast();

  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeSection, setActiveSection] = useState('overview');

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const sessionRes = await apiFetch('/check-session', { method: 'GET' });
        const sessionData = await sessionRes.json();

        if (sessionData.sessionData?.isAlumni && sessionData.sessionData?.userType === 'alumni') {
          setIsAuthenticated(true);
        } else {
          navigate('/alumni-login');
        }
      } catch {
        navigate('/alumni-login');
      } finally {
        setLoading(false);
      }
    })();
  }, [navigate]);

  const handleNavClick = (id) => {
    setActiveSection(id);

    // Handle navigation for specific sections
    if (id === 'opportunities') {
      navigate('/opportunities-alumni');
      return;
    }

    if (id !== 'overview') {
      showToast(`${id.charAt(0).toUpperCase() + id.slice(1)} section is coming soon!`, 'warning');
    }
  };

  const handleLogout = () => {
    navigate('/alumni-login');
    showToast('Logged out successfully', 'success');
  };

  // Statistics data
  const stats = [
    { label: 'Students Mentored', value: '8', icon: UsersIcon, color: 'border-l-amber-500' },
    { label: 'Events Hosted', value: '5', icon: CalendarIcon, color: 'border-l-amber-500' },
    { label: 'Opportunities Posted', value: '12', icon: BriefcaseIcon, color: 'border-l-amber-500' },
    { label: 'Student Connections', value: '45', icon: GraduationCapIcon, color: 'border-l-amber-500' },
  ];

  const recentActivities = [
    {
      initials: 'JS',
      name: 'John Smith',
      action: 'applied to your Software Engineering internship',
      time: '2 hours ago'
    },
    {
      initials: 'EM',
      name: 'Emily Martinez',
      action: 'requested mentorship',
      time: '1 day ago'
    },
    {
      initials: 'EV',
      name: 'Event',
      action: 'Your event "AI Career Paths" received 25 new registrations',
      time: '3 days ago'
    },
  ];

  const pendingRequests = [
    {
      type: 'Mentorship Request',
      name: 'Emily Martinez - Computer Science',
      action: 'mentorship'
    },
    {
      type: 'Event Speaker Request',
      name: 'Tech Career Fair 2024',
      action: 'event'
    },
  ];

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-slate-50 to-slate-200">
      <AnimatedBackground userType="alumni" />

      {/* Left Sidebar */}
      <AlumniSidebar />

      {/* Main Content */}
      <div className="flex-1 p-8 relative z-10">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-gray-900">Welcome back, Sayam!</h1>
          </div>
          <span className="inline-flex items-center px-4 py-2 bg-amber-500 text-white text-sm font-semibold rounded-full">
            Active Alumni
          </span>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className={`bg-white rounded-xl shadow-sm p-6 border-l-4 ${stat.color} hover:shadow-md transition-shadow`}
              >
                <div className="flex items-center justify-between mb-4">
                  <Icon className="w-10 h-10 text-amber-500" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </div>
            );
          })}
        </div>

        {/* Recent Activity and Pending Requests */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Activity */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Recent Activity</h3>
            <div className="space-y-4">
              {recentActivities.map((activity, index) => (
                <div key={index} className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className="w-12 h-12 bg-amber-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-semibold text-sm">{activity.initials}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-900">
                      <span className="font-semibold">{activity.name}</span> {activity.action}
                    </p>
                    <div className="flex items-center mt-1 text-xs text-gray-500">
                      <ClockIcon className="w-4 h-4 mr-1" />
                      {activity.time}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Pending Requests */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Pending Requests</h3>
            <div className="space-y-4">
              {pendingRequests.map((request, index) => (
                <div key={index} className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className="text-sm font-semibold text-gray-900 mb-1">{request.type}</div>
                  <div className="text-sm text-gray-600 mb-4">{request.name}</div>
                  <div className="flex space-x-3">
                    <button className="flex-1 px-4 py-2 bg-amber-500 text-white text-sm font-semibold rounded-lg hover:bg-amber-600 transition-colors">
                      Accept
                    </button>
                    <button className="flex-1 px-4 py-2 bg-gray-200 text-gray-700 text-sm font-semibold rounded-lg hover:bg-gray-300 transition-colors">
                      Decline
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


