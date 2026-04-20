import dotenv from 'dotenv';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { connectDB } from './config/db.js'; // adjust path if needed
import adminRouter from './routes/adminRouter.js';
import session from 'express-session';
import facultyRouter from './routes/facultyRouter.js';
import studentRouter from './routes/studentRouter.js';
import alumniRouter from './routes/alumniRouter.js';
import forumRouter from './routes/forumRouter.js';
import http from 'http';
import { Server as SocketIOServer } from 'socket.io';
import mongoose from 'mongoose';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5001;

// Message schema for forum chat messages
const forumMessageSchema = new mongoose.Schema({
  userId: String,
  userType: String,
  content: String,
  createdAt: { type: Date, default: Date.now }
});
const ForumMessage = mongoose.models.ForumMessage || mongoose.model('ForumMessage', forumMessageSchema);

app.use(express.json());

app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false } // set true for HTTPS in production
}));

const server = http.createServer(app);
const io = new SocketIOServer(server, {
  cors: {
    origin: "*", // For development - restrict to client URL in production
    methods: ["GET", "POST"]
  }
});

// Socket.IO event handlers for real-time chat
io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  socket.on('sendMessage', async (data) => {
    // Save incoming message to MongoDB
    const msg = new ForumMessage(data);
    await msg.save();

    // Broadcast saved message to all clients
    io.emit('receiveMessage', msg);
  });

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

// Connect MongoDB then start server
connectDB().then(() => {
  server.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
});

// Session check route
app.get("/check-session", async (req, res) => {
  res.json({ sessionData: req.session });
});

// Logout route
app.post("/logout", async (req, res) => {
  if (!req.session) {
    return res.status(400).json({ error: 'No active session' });
  }

  const userType = req.session.userType; // 'admin', 'faculty', 'student'

  req.session.destroy((err) => {
    if (err) {
      console.error('Session destruction error:', err);
      return res.status(500).json({ error: 'Failed to logout' });
    }

    res.clearCookie('connect.sid');

    const redirectMap = {
      admin: '/admin-login',
      faculty: '/faculty-login',
      student: '/student-login'
    };

    return res.json({
      message: 'Logged out successfully',
      success: true,
      redirectTo: redirectMap[userType] || '/login'
    });
  });
});

// API routes (ensure forumRouter supports GET /history for chat history)
app.use("/admin", adminRouter);
app.use("/faculty", facultyRouter);
app.use("/student", studentRouter);
app.use("/forum", forumRouter);
app.use("/alumni", alumniRouter);

// Serve React static files from build folder
app.use(express.static(path.join(__dirname, '../client/build')));

// React catch-all route for client-side routing
app.get('{*any}', (req, res) => {
  res.sendFile(path.join(__dirname, '../client/build/index.html'));
});
