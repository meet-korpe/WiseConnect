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

function AdminSidebar({ children }) {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const toggleSidebar = () => setSidebarOpen(!sidebarOpen);
    const closeSidebar = () => setSidebarOpen(false);

    // 👇 Your nav items
    const navItems = [
        { id: "dashboard", label: "Dashboard", path: "/admin-dashboard" },
        { id: "facultyupload", label: "Add Faculty", path: "/admin/faculty-upload" },
        { id: "studentlist", label: "Student List", path: "/admin/student-list" },
        { id: "facultylist", label: "Faculty List", path: "/admin/faculty-list" },
        { id: "alumnilist", label: "Alumni List", path: "/admin/alumni-list" },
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

export default AdminSidebar;
