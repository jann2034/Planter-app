const db = require('../services/database');

// Add a new message to the database
const addMessage = async (senderId, receiverId, message) => {
    try {
        const query = `
            INSERT INTO messages (sender_id, receiver_id, message, timestamp)
            VALUES (?, ?, ?, NOW())
        `;
        const [result] = await db.execute(query, [senderId, receiverId, message]);
        return { id: result.insertId, senderId, receiverId, message, timestamp: new Date() };
    } catch (error) {
        console.error('Database error in addMessage:', error);
        throw error;
    }
};

// Fetch messages between two users
const getMessages = async (senderId, receiverId) => {
    try {
        const query = `
            SELECT * FROM messages
            WHERE (sender_id = ? AND receiver_id = ?)
            OR (sender_id = ? AND receiver_id = ?)
            ORDER BY timestamp ASC
        `;
        const [messages] = await db.execute(query, [senderId, receiverId, receiverId, senderId]);
        return messages;
    } catch (error) {
        console.error('Database error in getMessages:', error);
        throw error;
    }
};

module.exports = { addMessage, getMessages };