"use client";

import React, { useEffect, useMemo, useState } from "react";
import Sidebar from "../dashboards/Sidebar";
import AnimatedBackground from "../logins/AnimatedBackground";
import apiFetch from "../../api";

function DataTable({ title, rows }) {
    const columns = useMemo(() => {
        if (!rows || rows.length === 0) return [];
        const keySet = new Set();
        rows.forEach((row) => {
            Object.keys(row).forEach((k) => keySet.add(k));
        });
        const ordered = ["_id", ...[...keySet].filter(k => k !== "_id" && k !== "__v"), "__v"];
        return ordered.filter((k, idx) => ordered.indexOf(k) === idx);
    }, [rows]);

    const renderCell = (value) => {
        if (value === null || value === undefined) return "";
        if (Array.isArray(value)) return value.join(", ");
        if (typeof value === "object") return JSON.stringify(value);
        return String(value);
    };

    return (
        <div className="bg-white rounded-2xl p-6 shadow-sm">
            <div className="mb-4">
                <h3 className="text-xl font-semibold">{title}</h3>
                <p className="text-gray-500 text-sm">Total: {rows?.length || 0}</p>
            </div>
            <div className="overflow-auto border border-gray-200 rounded-lg">
                <table className="min-w-full text-sm">
                    <thead className="bg-gray-50">
                        <tr>
                            {columns.map((c) => (
                                <th key={c} className="px-3 py-2 text-left font-medium text-gray-600 whitespace-nowrap">{c}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {(rows || []).map((row) => (
                            <tr key={row._id} className="border-t">
                                {columns.map((c) => (
                                    <td key={c} className="px-3 py-2 align-top text-gray-800 whitespace-pre-wrap">
                                        {renderCell(row[c])}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default function AdminUserLists() {
    const [loading, setLoading] = useState(true);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [activeTab, setActiveTab] = useState("students");
    const [students, setStudents] = useState([]);
    const [faculties, setFaculties] = useState([]);
    const [alumni, setAlumni] = useState([]);

    useEffect(() => {
        apiFetch('/check-session')
            .then(res => res.json())
            .then(data => {
                if (data.sessionData && data.sessionData.isAdmin && data.sessionData.userType === 'admin') {
                    setIsAuthenticated(true);
                }
            })
            .finally(() => setLoading(false));
    }, []);

    useEffect(() => {
        if (!isAuthenticated) return;
        Promise.all([
            fetch('/admin/list/students', { credentials: 'include' }).then(r => r.json()).catch(() => []),
            fetch('/admin/list/faculties', { credentials: 'include' }).then(r => r.json()).catch(() => []),
            fetch('/admin/list/alumni', { credentials: 'include' }).then(r => r.json()).catch(() => []),
        ]).then(([s, f, a]) => {
            setStudents(Array.isArray(s) ? s : []);
            setFaculties(Array.isArray(f) ? f : []);
            setAlumni(Array.isArray(a) ? a : []);
        });
    }, [isAuthenticated]);

    if (loading) return <div>Loading...</div>;
    if (!isAuthenticated) return null;

    return (
        <Sidebar role="admin">
            <AnimatedBackground userType="admin" />
            <div className="flex-1 p-8">
                <div className="mb-6">
                    <h1 className="text-3xl font-bold text-gray-900">User Lists</h1>
                    <p className="text-gray-600">View all users fetched from the database. All fields are shown.</p>
                </div>

                <div className="mb-6 flex gap-2">
                    {[
                        { id: 'students', label: 'Students' },
                        { id: 'faculties', label: 'Faculties' },
                        { id: 'alumni', label: 'Alumni' },
                    ].map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`px-4 py-2 rounded-md border ${activeTab === tab.id ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-gray-800 border-gray-300'}`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>

                {activeTab === 'students' && <DataTable title="Students" rows={students} />}
                {activeTab === 'faculties' && <DataTable title="Faculties" rows={faculties} />}
                {activeTab === 'alumni' && <DataTable title="Alumni" rows={alumni} />}
            </div>
        </Sidebar>
    );
}


