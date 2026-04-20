import React, { useState, useEffect } from "react";
import "./styles/events.css";
import Sidebar from "./StudentSidebar";
import AnimatedBackground from "../logins/AnimatedBackground"
import { useNavigate } from "react-router-dom";
import { useToast } from "../dashboards/ToastProvider";

function StudentEvents() {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const navigate = useNavigate();
    const showToast = useToast();

    useEffect(() => {
        setLoading(true);
        fetch("/check-session", {
            method: "GET",
            credentials: "include",
        })
            .then((res) => res.json())
            .then((data) => {
                if (
                    data.sessionData &&
                    data.sessionData.isStudent &&
                    data.sessionData.userType === "student"
                ) {
                    setIsAuthenticated(true);
                    return fetch("/student/get-events", {
                        method: "GET",
                        credentials: "include",
                    });
                } else {
                    navigate("/student-login");
                    return Promise.reject("Not authenticated");
                }
            })
            .then((res) => res.json())
            .then((data) => {
                if (data && Array.isArray(data.events)) {
                    setEvents(data.events);
                } else {
                    showToast("Failed to load events", "error");
                }
            })
            .catch((err) => {
                if (err !== "Not authenticated") {
                    console.error("Error loading events:", err);
                    showToast("Failed to load events", "error");
                }
            })
            .finally(() => setLoading(false));
    }, [navigate, showToast]);

    if (loading) {
        return (
            <div className="page-content" style={{ display: "flex", height: "100vh" }}>
                <Sidebar />
                <div className="events-page" style={{ margin: "3rem" }}>
                    <h2>Loading events...</h2>
                </div>
            </div>
        );
    }

    if (!isAuthenticated) {
        // Optionally render null or a splash while redirecting
        return null;
    }
    return (
        <div className="page-content" style={{ display: "flex", minHeight: "100vh" }}>
            <Sidebar />
            <AnimatedBackground userType="student" />
            <div className="events-page" style={{ margin: "3rem", width: "100%" }}>
                <div className="page-header">
                    <h1>Upcoming Events</h1>
                </div>

                {events.length === 0 ? (
                    <p>No events available right now.</p>
                ) : (
                    <div className="events-grid">
                        {events.map((ev) => (
                            <div key={ev._id} className="event-card-md">
                                <div className="event-body" style={{ padding: "1.5rem" }}>
                                    {/* Header */}
                                    <div className="event-header" style={{ display: "flex", justifyContent: "space-between" }}>
                                        <div className="event-title" style={{ fontSize: "1.25rem", fontWeight: 600 }}>
                                            {ev.title}
                                        </div>
                                        <span
                                            className="chip"
                                            style={{
                                                color: "white",
                                                background:
                                                    ev.status === "Ongoing"
                                                        ? "#10b981"
                                                        : ev.status === "Upcoming"
                                                            ? "#3b82f6"
                                                            : ev.status === "Completed"
                                                                ? "#6b7280"
                                                                : ev.status === "Cancelled"
                                                                    ? "#ef4444"
                                                                    : "#f59e0b",
                                                padding: "0.3rem 0.6rem",
                                                borderRadius: "8px",
                                                fontSize: "0.8rem",
                                            }}
                                        >
                                            {ev.status}
                                        </span>
                                    </div>

                                    {/* Schedule info */}
                                    <div className="muted" style={{ color: "#6b7280", marginTop: "4px" }}>
                                        {new Date(ev.startDate).toLocaleDateString("en-IN", {
                                            day: "numeric",
                                            month: "short",
                                            year: "numeric",
                                        })}{" "}
                                        • {ev.startTime}
                                        {ev.endTime ? ` - ${ev.endTime}` : ""}
                                    </div>

                                    {/* Description */}
                                    <p className="event-desc" style={{ margin: "10px 0", lineHeight: 1.5 }}>
                                        {ev.description}
                                    </p>

                                    {/* Event details */}
                                    <div className="event-details" style={{ fontSize: "0.9rem" }}>
                                        <p><strong>Organizer:</strong> {ev.organizer}</p>
                                        <p><strong>Category:</strong> {ev.category}</p>
                                        <p><strong>Venue:</strong> {ev.venue || "TBD"}</p>
                                        <p><strong>Mode:</strong> {ev.locationType}</p>
                                        <p><strong>Audience:</strong> {ev.audience || "General"}</p>
                                    </div>

                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

export default StudentEvents;
