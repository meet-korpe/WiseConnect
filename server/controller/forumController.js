import ForumMessage from '../models/ForumMessage.js';

export const getForumHistory = async (req, res) => {
    try {
        const messages = await ForumMessage.find().sort({ createdAt: 1 }).limit(100);
        res.json(messages);
    } catch (err) {
        res.status(500).json({ error: 'Error fetching history' });
    }
};