import React from "react";
import Sidebar from "./Sidebar";

// Simple icon components
const Users = ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
    </svg>
);

const MessageSquare = ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
    </svg>
);

const Calendar = ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
);

const ChevronRight = ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
    </svg>
);

function AlumniDashboard() {
    // 📊 KPI cards content for alumni
    const kpis = [
        { label: "Students Mentored", value: 0 },
        { label: "Active Connections", value: 0 },
        { label: "Events Hosted", value: 0 },
        { label: "Alumni Rating", value: "0" },
    ];
    
    // 📰 Recent student activity
    const recent = [
        // { who: "JS", name: "John Smith", text: "connected with you for career advice", time: "1 hour ago" },
        // { who: "MJ", name: "Maria Johnson", text: "joined your networking event", time: "3 hours ago" },
        // { who: "AL", name: "Alex Lee", text: "requested mentorship guidance", time: "1 day ago" },
    ];
    
    // 📅 Upcoming events
    const upcoming = [
        // { title: "Alumni Networking Mixer", mentee: "Open Event", date: "Dec 16, 2024", time: "6:00 PM", cta: "Attend" },
        // { title: "Career Guidance Workshop", mentee: "For Students", date: "Dec 18, 2024", time: "4:00 PM", cta: "Host" },
    ];

    return (
        <Sidebar role="alumni">
            <div className="flex-1 p-8">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">Alumni Dashboard</h1>
                    <p className="text-gray-600 mt-2">Connect with students and give back to your community</p>
                </div>

                <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {kpis.map((kpi) => (
                        <div key={kpi.label} className="bg-white rounded-2xl p-6 shadow-sm">
                            <div className="text-sm text-gray-600 mb-2">{kpi.label}</div>
                            <div className="text-3xl font-bold">{kpi.value}</div>
                        </div>
                    ))}
                </div>
                
                <div className="mt-6 grid gap-6 lg:grid-cols-3">
                    <div className="bg-white rounded-2xl p-6 shadow-sm lg:col-span-2">
                        <div className="flex items-center gap-2 mb-4">
                            <Users className="h-4 w-4" />
                            <h3 className="text-lg font-semibold">Recent Student Activity</h3>
                        </div>
                        <div className="space-y-4">
                            {recent.map((r, idx) => (
                                <div key={idx} className="flex items-start gap-3">
                                    <div className="h-9 w-9 rounded-full bg-amber-100 flex items-center justify-center">
                                        <span className="text-sm font-medium">{r.who}</span>
                                    </div>
                                    <div className="flex-1">
                                        <div className="text-sm">
                                            <span className="font-medium">{r.name}</span>
                                            <span className="text-gray-600"> {r.text.replace(r.name, "")} </span>
                                        </div>
                                        <div className="text-xs text-gray-500 mt-0.5">{r.time}</div>
                                    </div>
                                    <ChevronRight className="h-4 w-4 text-gray-400" />
                                </div>
                            ))}
                        </div>
                    </div>
                    
                    <div className="bg-white rounded-2xl p-6 shadow-sm">
                        <div className="flex items-center gap-2 mb-2">
                            <Calendar className="h-4 w-4" />
                            <h3 className="text-lg font-semibold">Upcoming Events</h3>
                        </div>
                        <p className="text-sm text-gray-600 mb-4">Events you're hosting or attending</p>
                        <div className="space-y-4">
                            {upcoming.map((e, i) => (
                                <div key={i} className="rounded-xl border p-4">
                                    <div className="font-medium">{e.title}</div>
                                    <div className="text-sm text-gray-600 mb-1">with {e.mentee}</div>
                                    <div className="text-sm text-gray-600">{e.date} • {e.time}</div>
                                    <div className="mt-3 flex gap-2">
                                        <button className="px-3 py-1 bg-amber-600 text-white text-sm rounded hover:bg-amber-700">
                                            {e.cta}
                                        </button>
                                        <button className="px-3 py-1 border border-gray-300 text-sm rounded hover:bg-gray-50">
                                            Reschedule
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </Sidebar>
    );
}

export default AlumniDashboard;
