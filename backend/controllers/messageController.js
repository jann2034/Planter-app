const { getMessages } = require('../models/messageModel');

const fetchMessages = async (req, res) => {
    const { senderId, receiverId } = req.query;

    try {
        const messages = await getMessages(senderId, receiverId);
        res.json(messages);
    } catch (error) {
        console.error('Error fetching messages:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

module.exports = { fetchMessages };