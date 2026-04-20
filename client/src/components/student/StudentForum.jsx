import React, { useEffect, useState, useRef } from "react";
import AnimatedBackground from "../logins/AnimatedBackground";
import StudentSidebar from "./StudentSidebar";  
import { io } from "socket.io-client";
import { useNavigate } from "react-router-dom";
import { useToast } from "../dashboards/ToastProvider";
import API_BASE_URL from "../../config";
import apiFetch from "../../api";

const socket = io(API_BASE_URL); // Use your backend server address/port


export default function AlumniForum() {
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState("");
    const messagesEndRef = useRef(null);
    const [loading, setLoading] = useState(true);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [userId, setUserId] = useState(null);
    const [userType, setUserType] = useState(null);

    const navigate = useNavigate();
    const { showToast } = useToast();

    // All useEffects are declared before any return
    useEffect(() => {
        fetch('/check-session', { method: 'GET', credentials: 'include' })
            .then(res => res.json())
            .then(data => {
                if (data.sessionData && data.sessionData.isStudent && data.sessionData.userType === 'student') {
                    setIsAuthenticated(true);
                    setUserId(data.sessionData.studentId);
                    setUserType(data.sessionData.userType);
                } else {
                    navigate('/student-login');
                }
            })
            .catch(err => {
                console.error('Failed to authenticate:', err);
                showToast('Failed to load profile', 'error');
                navigate('/student-login');
            })
            .finally(() => setLoading(false));
    }, [navigate, showToast]);

    useEffect(() => {
        if (!isAuthenticated) return; // Safe to avoid fetching if not authenticated

        apiFetch('/forum/history')
            .then(res => res.json())
            .then(data => setMessages(data));
    }, [isAuthenticated]);

    useEffect(() => {
        if (!isAuthenticated) return;

        socket.on("receiveMessage", (msg) => {
            setMessages(prev => [...prev, msg]);
        });

        return () => {
            socket.off("receiveMessage");
        };
    }, [isAuthenticated]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    // Early returns only after the hooks
    if (loading) {
        return (
            <div className="page-content flex-center" style={{ height: '100vh' }}>
                <div>Loading forum...</div>
            </div>
        );
    }

    if (!isAuthenticated) return null;

    // Send message handler
    function send() {
        if (!input.trim()) return;
        const msgObj = {
            userId, // unique user id
            userType, // 'alumni', 'student', or 'faculty'
            content: input, // chat text
            createdAt: new Date() // add createdAt for display
        };
        socket.emit("sendMessage", msgObj);
        setInput("");
    }

    return (
        <div style={{ display: 'flex' }}>
            <StudentSidebar />
            <AnimatedBackground userType="student" />
            <div className="flex-1 p-8 max-w-4xl mx-auto" style={{ marginTop: '5rem' }}>
                <h1 className="text-3xl font-extrabold mb-6 text-gray-800 tracking-wide">Discussion Forum</h1>
                <div className="bg-white rounded-xl shadow-lg border border-gray-300 p-6 mb-6 h-[65vh] overflow-auto flex flex-col">
                    {messages.length === 0 ? (
                        <div className="text-center text-gray-400 mt-20 select-none">No messages yet — be the first to share!</div>
                    ) : (
                        messages.map(m => (
                            <div
                                key={m._id}
                                className={`mb-4 p-3 rounded-lg max-w-[75%] ${m.userType === 'alumni' ? 'bg-blue-50 text-blue-900 self-end' : 'bg-gray-100 text-gray-900 self-start'
                                    } shadow-sm`}
                            >
                                <div className="text-xs font-mono text-gray-500 mb-1">
                                    {m.userType.charAt(0).toUpperCase() + m.userType.slice(1)} • {new Date(m.createdAt).toLocaleString()}
                                </div>
                                <div className="whitespace-pre-line">{m.content}</div>
                            </div>
                        ))
                    )}
                    <div ref={messagesEndRef} />
                </div>

                <div className="flex gap-3">
                    <input
                        type="text"
                        className="flex-1 border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                        value={input}
                        onChange={e => setInput(e.target.value)} style={{ padding: 'unset' }}
                        placeholder="Share something with the community..."
                        onKeyDown={(e) => { if (e.key === 'Enter') send(); }}
                    />
                    <button
                        onClick={send}
                        className="px-6 py-3 bg-blue-600 rounded-lg text-white font-semibold hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
                        disabled={!input.trim()}
                    >
                        Send
                    </button>
                </div>
            </div>
        </div>
    );
}
