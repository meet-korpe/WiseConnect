

// const Sidebar = () => {
//   const location = useLocation();
//   const { toast } = useToast();
//   const [isOpen, setIsOpen] = useState(false); // Start closed on mobile

//   const menuItems = [
//     { path: '/faculty/profile', label: 'My Profile', icon: '👤' },
//     { path: '/overview', label: 'Overview', icon: '🏠' },
//     { path: '/content-moderation', label: 'Content Moderation', icon: '🛡️' },
//     { path: '/user-management', label: 'User Management', icon: '👥' },
//     { path: '/event-management', label: 'Event Management', icon: '📅' },
//     { path: '/mentorship-oversight', label: 'Mentorship Oversight', icon: '👨‍🏫' },
//     { path: '/analytics', label: 'Analytics & Reports', icon: '📊' },
//     { path: '/announcements', label: 'Announcements', icon: '📢' },
//   ];

//   const blockedPaths = new Set(['/overview', '/announcements', '/analytics', '/user-management']);

//   const handleNavClick = (e, item) => {
//     if (blockedPaths.has(item.path)) {
//       e.preventDefault();
//       toast({
//         title: `${item.label} is coming soon`,
//         description: 'This feature is being built and will be released shortly.',
//         variant: 'destructive',
//         duration: 5000,
//       });
//     }
//   };

//   const toggleSidebar = () => {
//     setIsOpen(!isOpen);
//   };

//  
// };

import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import "../student/styles/sidebar.css";

function Sidebar({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  return (
    <div className="app-container">
      {/* Mobile Menu Button */}
      <button
        className="mobile-menu-btn"
        onClick={toggleSidebar}
        aria-label="Toggle menu"
      >
        ☰
      </button>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div className="sidebar-overlay" onClick={closeSidebar} />
      )}

      <aside className={`sidebar ${sidebarOpen ? "open" : ""}`}>
        <div className="brand">JS</div>
        <nav>
          <NavLink
            to="/faculty-dashboard"
            className={({ isActive }) => `nav-item${isActive ? " active" : ""}`}
            onClick={closeSidebar}
          >
            Dashboard
          </NavLink>
          <NavLink
            to="/faculty/add-alumni"
            className={({ isActive }) => `nav-item${isActive ? " active" : ""}`}
            onClick={closeSidebar}
          >
            Add Alumni
          </NavLink>
          <NavLink
            to="/faculty/add-students"
            className={({ isActive }) => `nav-item${isActive ? " active" : ""}`}
            onClick={closeSidebar}
          >
            Add Students
          </NavLink>
          <NavLink
            to="/faculty/event-oversight"
            className={({ isActive }) => `nav-item${isActive ? " active" : ""}`}
            onClick={closeSidebar}
          >
            Events
          </NavLink>
          <NavLink
            to="/faculty/internships"
            className={({ isActive }) => `nav-item${isActive ? " active" : ""}`}
            onClick={closeSidebar}
          >
            Internships
          </NavLink>
          <NavLink
            to="/faculty/forum"
            className={({ isActive }) => `nav-item${isActive ? " active" : ""}`}
            onClick={closeSidebar}
          >
            Forums
          </NavLink>
          <NavLink
            to="/faculty/profile"
            className={({ isActive }) => `nav-item${isActive ? " active" : ""}`}
            onClick={closeSidebar}
          >
            Profile
          </NavLink>
        </nav>
      </aside>
    </div>
  );
}

export default Sidebar;
