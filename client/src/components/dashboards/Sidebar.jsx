import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useToast } from "./ToastProvider";
import { GraduationCap } from 'lucide-react';
import Navigation from "../Navigation";
import AnimatedBackground from "../logins/AnimatedBackground";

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

const DocumentIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
  </svg>
);

const CalendarIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
  </svg>
);

const ChartIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
  </svg>
);

const PercentIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
  </svg>
);

const ChevronDownIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
  </svg>
);

const ChevronUpIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
  </svg>
);

const ChevronRightIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
  </svg>
);

const ChevronLeftIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
  </svg>
);

const PlusIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
  </svg>
);

// SidebarProps: { children: React.ReactNode, role: 'student' | 'mentor' | 'admin' | 'faculty' }
// MenuItem: { id, label, icon, badge?, badgeColor?, hasSubmenu?, submenu? }

export default function Sidebar({ children, role }) {
  const navigate = useNavigate();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [expandedMenus, setExpandedMenus] = useState([]);
  const [activeMenu, setActiveMenu] = useState('dashboard');
  const { showToast } = useToast();

  const getMenuItems = () => {

    switch (role) {
      case 'student':
        return [
          {
            id: 'student-dashboard',
            label: 'Dashboard',
            icon: <HomeIcon className="w-5 h-5" />
          },
          {
            id: 'alumni',
            label: 'Find Alumni',
            icon: <UsersIcon className="w-5 h-5" />,
            hasSubmenu: true,
            submenu: [
              { id: 'search', label: 'Search Alumni' },
              { id: 'connections', label: 'My Connections' }
            ]
          },
          {
            id: 'mentors',
            label: 'My Mentors',
            icon: <UsersIcon className="w-5 h-5" />
          },
          {
            id: 'events',
            label: 'Events',
            icon: <CalendarIcon className="w-5 h-5" />
          },
          {
            id: 'opportunities',
            label: 'Opportunities',
            icon: <DocumentIcon className="w-5 h-5" />
          }
        ];

      case 'alumni':
        return [
          {
            id: 'alumni-dashboard',
            label: 'Dashboard',
            icon: <HomeIcon className="w-5 h-5" />
          },
          {
            id: 'mentees',
            label: 'My Mentees',
            icon: <UsersIcon className="w-5 h-5" />
          },
          {
            id: 'sessions',
            label: 'Sessions',
            icon: <CalendarIcon className="w-5 h-5" />,
            badge: '3',
            badgeColor: 'bg-orange-500'
          },
          {
            id: 'alumniopportunities',
            label: 'Opportunities',
            icon: <DocumentIcon className="w-5 h-5" />
          },
          {
            id: 'reports',
            label: 'Reports',
            icon: <ChartIcon className="w-5 h-5" />,
            hasSubmenu: true,
            submenu: [
              { id: 'mentee-progress', label: 'Mentee Progress' },
              { id: 'session-history', label: 'Session History' }
            ]
          }
        ];

      case 'admin':
        return [
          {
            id: 'users',
            label: 'User Management',
            icon: <UsersIcon className="w-5 h-5" />
          },
          {
            id: 'content',
            label: 'Content Moderation',
            icon: <DocumentIcon className="w-5 h-5" />,
            badge: '8',
            badgeColor: 'bg-green-500'
          },
          {
            id: 'analytics',
            label: 'Analytics',
            icon: <ChartIcon className="w-5 h-5" />,
            hasSubmenu: true,
            submenu: [
              { id: 'user-analytics', label: 'User Analytics' },
              { id: 'engagement', label: 'Engagement Metrics' },
              { id: 'reports', label: 'Reports' }
            ]
          },
          {
            id: 'settings',
            label: 'System Settings',
            icon: <ChartIcon className="w-5 h-5" />
          }
        ];

      case 'faculty':
        return [
          {
            id: 'audience',
            label: 'Audience',
            icon: <UsersIcon className="w-5 h-5" />,
            hasSubmenu: true,
            submenu: [
              { id: 'students', label: 'Students' },
              { id: 'mentors', label: 'Mentors' },
              { id: 'alumni', label: 'Alumni' }
            ]
          },
          {
            id: 'posts',
            label: 'Posts',
            icon: <DocumentIcon className="w-5 h-5" />,
            badge: '8',
            badgeColor: 'bg-green-500'
          },
          {
            id: 'schedules',
            label: 'Schedules',
            icon: <CalendarIcon className="w-5 h-5" />,
            badge: '3',
            badgeColor: 'bg-orange-500'
          },
          {
            id: 'income',
            label: 'Income',
            icon: <ChartIcon className="w-5 h-5" />,
            hasSubmenu: true,
            submenu: [
              { id: 'earnings', label: 'Earnings' },
              { id: 'refunds', label: 'Refunds', active: true },
              { id: 'declines', label: 'Declines' },
              { id: 'payouts', label: 'Payouts' }
            ]
          },
          {
            id: 'promote',
            label: 'Promote',
            icon: <PercentIcon className="w-5 h-5" />,
            hasSubmenu: true,
            submenu: [
              { id: 'campaigns', label: 'Campaigns' },
              { id: 'analytics', label: 'Analytics' }
            ]
          }
        ];

      default:
        return;
    }
  };

  const menuItems = getMenuItems();

  const toggleMenu = (menuId) => {
    setExpandedMenus(prev =>
      prev.includes(menuId)
        ? prev.filter(id => id !== menuId)
        : [...prev, menuId]
    );
  };

  const handleMenuClick = (menuId, hasSubmenu) => {
    if (hasSubmenu) {
      toggleMenu(menuId);
    } else {
      // Handle navigation for specific menu items
      if (menuId === 'opportunities') {
        navigate('/opportunities');
        return;
      }

      if (menuId === 'student-dashboard') {
        navigate('/student-dashboard');
        return;
      }

      if (menuId === 'alumniopportunities') {
        navigate('/opportunities-alumni');
        return;
      }

      if (menuId === 'alumni-dashboard') {
        navigate('/alumni-dashboard');
        return;
      }

      // Check if this is an incomplete section
      const incompleteSections = [
        'alumni', 'mentors', 'events', // Student (removed 'opportunities')
        'mentees', 'sessions', 'reports', // Mentor
        'users', 'content', 'analytics', 'settings', // Admin
        'audience', 'posts', 'schedules', 'income', 'promote' // Faculty
      ];

      if (incompleteSections.includes(menuId)) {
        showToast(
          "This section is currently under development. Please check back later!",
          "warning",
          3000
        );
        return;
      }

      setActiveMenu(menuId);
    }
  };

  const handleSubmenuClick = (submenuId) => {
    // Check if this is an incomplete submenu
    const incompleteSubmenus = [
      'search', 'connections', // Student alumni
      'mentee-progress', 'session-history', // Mentor reports
      'user-analytics', 'engagement', 'reports', // Admin analytics
      'students', 'mentors', 'alumni', // Faculty audience
      'earnings', 'refunds', 'declines', 'payouts', // Faculty income
      'campaigns', 'analytics' // Faculty promote
    ];

    if (incompleteSubmenus.includes(submenuId)) {
      showToast(
        "This section is currently under development. Please check back later!",
        "warning",
        3000
      );
      return;
    }

    setActiveMenu(submenuId);
  };

  const toggleSidebar = () => {
    setIsCollapsed(!isCollapsed);
  };

  return (
    <div className={`relative flex min-h-screen ${role === 'admin' ? 'bg-gradient-to-br from-slate-50 to-slate-200' : 'bg-gray-50'}`}>
      {role === 'admin' && <AnimatedBackground userType="admin" />}
      {/* Sidebar */}
      <div className={`${isCollapsed ? 'w-16' : 'w-64'} bg-white border-r border-gray-200 transition-all duration-300 flex flex-col relative z-10`}>
        <nav className="flex-1 py-4 pt-16">
          {menuItems.map((item) => (
            <div key={item.id}>
              <div
                className={`flex items-center justify-between px-4 py-3 cursor-pointer transition-colors ${activeMenu === item.id ? 'bg-gray-100 text-gray-900' : 'text-gray-700 hover:bg-gray-50'
                  }`}
                onClick={() => handleMenuClick(item.id, !!item.hasSubmenu)}
              >
                <div className="flex items-center space-x-3">
                  <span className="text-gray-600">{item.icon}</span>
                  {!isCollapsed && (
                    <>
                      <span className="font-medium">{item.label}</span>
                      {item.badge && (
                        <span className={`px-2 py-1 text-xs text-white rounded-full ${item.badgeColor}`}>
                          {item.badge}
                        </span>
                      )}
                    </>
                  )}
                </div>
                {!isCollapsed && item.hasSubmenu && (
                  <span className="text-gray-400">
                    {expandedMenus.includes(item.id) ? (
                      <ChevronUpIcon className="w-4 h-4" />
                    ) : (
                      <ChevronDownIcon className="w-4 h-4" />
                    )}
                  </span>
                )}
              </div>

              {/* Submenu */}
              {!isCollapsed && item.hasSubmenu && expandedMenus.includes(item.id) && (
                <div className="ml-8 space-y-1">
                  {item.submenu?.map((subItem) => (
                    <div
                      key={subItem.id}
                      className={`flex items-center justify-between px-4 py-2 cursor-pointer transition-colors ${subItem.active ? 'bg-gray-200 text-gray-900' : 'text-gray-600 hover:bg-gray-50'
                        }`}
                      onClick={() => handleSubmenuClick(subItem.id)}
                    >
                      <span className="text-sm">{subItem.label}</span>
                      {subItem.active && (
                        <ChevronRightIcon className="w-3 h-3 text-gray-400" />
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Toggle Button */}
        <div className="p-4 border-t border-gray-200">
          <button
            onClick={toggleSidebar}
            className="w-full flex items-center justify-center p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          >
            {isCollapsed ? (
              <ChevronRightIcon className="w-5 h-5" />
            ) : (
              <ChevronLeftIcon className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col pt-16 relative z-10">
        {children}
      </div>
    </div>
  );
}
