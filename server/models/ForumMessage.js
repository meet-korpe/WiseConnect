import mongoose from 'mongoose';

const forumMessageSchema = new mongoose.Schema({
    userId: String,
    userType: String,
    content: String,
    createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('ForumMessage', forumMessageSchema);
