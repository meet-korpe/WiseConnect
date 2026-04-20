import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import "../student/styles/sidebar.css";

function StudentSidebar({ children }) {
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
            to="/student/overview"
            className={({ isActive }) => `nav-item${isActive ? " active" : ""}`}
            onClick={closeSidebar}
          >
            Overview
          </NavLink>
          <NavLink
            to="/student/find-alumni"
            className={({ isActive }) => `nav-item${isActive ? " active" : ""}`}
            onClick={closeSidebar}
          >
            Find Alumni
          </NavLink>
          <NavLink
            to="/student/my-mentors"
            className={({ isActive }) => `nav-item${isActive ? " active" : ""}`}
            onClick={closeSidebar}
          >
            My Mentors
          </NavLink>
          <NavLink
            to="/student/events"
            className={({ isActive }) => `nav-item${isActive ? " active" : ""}`}
            onClick={closeSidebar}
          >
            Events
          </NavLink>
          <NavLink
            to="/student/internships"
            className={({ isActive }) => `nav-item${isActive ? " active" : ""}`}
            onClick={closeSidebar}
          >
            Internships
          </NavLink>
          <NavLink
            to="/student/forum"
            className={({ isActive }) => `nav-item${isActive ? " active" : ""}`}
            onClick={closeSidebar}
          >
            Forums
          </NavLink>
          <NavLink
            to="/student/personal-profile"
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

export default StudentSidebar;
