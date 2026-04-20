"use client";

import React, { useEffect, useState } from "react";
import Sidebar from "./Sidebar";

export default function DiscussionForum() {
    const [messages, setMessages] = useState([]);

    useEffect(() => {
        fetch('/forum/messages').then(r => r.json()).then(setMessages).catch(() => setMessages([]));
    }, []);

    return (
        <Sidebar role="admin">
            <div className="flex-1 p-6">
                <h1 className="text-2xl font-bold mb-4">Public Discussion</h1>
                <div className="bg-white rounded-lg border border-gray-200 p-4 h-[70vh] overflow-auto">
                    {messages.map(m => (
                        <div key={m._id} className="mb-3">
                            <div className="text-xs text-gray-500">{m.userType} • {new Date(m.createdAt).toLocaleString()}</div>
                            <div className="text-gray-900">{m.content}</div>
                        </div>
                    ))}
                </div>
            </div>
        </Sidebar>
    );
}


