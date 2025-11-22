const { addMessage, getMessages } = require('../models/messageModel');
const { Server } = require("socket.io");

const setupSocket = (server) => {
    const io = new Server(server, {
        cors: {
            origin: 'https://cc241051-10692.node.fhstp.cc',
            methods: ['GET', 'POST'],
        },
    });

    // Handle socket connections
    io.on('connection', (socket) => {
        console.log('A user connected:', socket.id);

        socket.on('private_message', async (data) => {
            const { senderId, receiverId, message } = data;

            try {
                const savedMessage = await addMessage(senderId, receiverId, message);

                // Convert IDs to strings for consistent comparison
                const messageToSend = {
                    id: savedMessage.id,
                    message: savedMessage.message,
                    timestamp: savedMessage.timestamp,
                    senderId: Number(savedMessage.senderId),
                    receiverId: Number(savedMessage.receiverId)
                };

                // Emit to both sender and receiver rooms
                // Convert IDs to strings to ensure consistent room names
                const senderRoom = senderId.toString();
                const receiverRoom = receiverId.toString();
                
                io.to(senderRoom).emit('new_message', messageToSend);
                io.to(receiverRoom).emit('new_message', messageToSend);
                
                console.log(`Message sent from ${senderRoom} to ${receiverRoom}`);
            } catch (error) {
                console.error('Error handling private message:', error);
            }
        });

        socket.on('join_room', (userId) => {
            // Ensure userId is a string for consistent room naming
            const roomName = userId.toString();
            socket.join(roomName);
            console.log(`User ${roomName} joined their private room`);
        });

        socket.on('disconnect', () => {
            console.log('A user disconnected:', socket.id);
        });
    });
};

module.exports = { setupSocket };