import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  HomeIcon,
  UsersIcon,
  BriefcaseIcon,
  CalendarIcon,
  GraduationCapIcon,
  MessageSquareIcon,
  UserIcon,
  SettingsIcon,
} from "lucide-react";
import "../student/styles/sidebar.css";

function AlumniSidebar({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);
  const closeSidebar = () => setSidebarOpen(false);

  // 👇 Your nav items
  const navItems = [
    { id: "overview", label: "Overview", path: "/alumni/overview" },
    { id: "mentorship", label: "Mentorship", path: "/alumni/mentorship-data" },
    { id: "opportunities", label: "My Opportunities", path: "/alumni/opportunities" },
    { id: "events", label: "My Events", path: "/alumni/my-events" },
    { id: "forums", label: "Forums", path: "/alumni/forum" },
    { id: "profile", label: "Profile", path: "/alumni/profile" }
  ];

  return (
    <div className="app-container">
      {/* Mobile Toggle Button */}
      <button
        className="mobile-menu-btn"
        onClick={toggleSidebar}
        aria-label="Toggle menu"
      >
        ☰
      </button>

      {/* Mobile Overlay */}
      {sidebarOpen && <div className="sidebar-overlay" onClick={closeSidebar} />}

      <aside className={`sidebar ${sidebarOpen ? "open" : ""}`}>
        <div className="brand">JS</div>

        <nav>
          {navItems.map(({ id, label, path }) => (
            <NavLink
              key={id}
              to={path}
              className={({ isActive }) => `nav-item${isActive ? " active" : ""}`}
              onClick={closeSidebar}
            >
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
      </aside>

    </div>
  );
}

export default AlumniSidebar;
