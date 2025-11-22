//chat kinda working version
import { useEffect, useState, useRef } from "react";
import SideMenu from "../components/SideMenu.jsx";
import TopMenu from "../components/TopMenu.jsx";
import { io } from "socket.io-client";
import apiService from "../services/apiService.js";
import userApi from "../services/userApi.js";
import './Chat.css';
import { API_BASE_URL } from "../services/apiConfig.js";

function Chat() {
    const [users, setUsers] = useState([]);
    const [filteredUsers, setFilteredUsers] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedUser, setSelectedUser] = useState(null);
    const [messages, setMessages] = useState([]);
    const [newMessage, setNewMessage] = useState('');
    const [socket, setSocket] = useState(null);
    const messagesEndRef = useRef(null);
    const [user, setUser] = useState(null);

    // Always store userId as string for consistent comparison
    const currentUserId = localStorage.getItem('userId')?.toString();

    // 🔁 Track selected user via ref for access in socket listener
    const selectedUserRef = useRef(null);

    useEffect(() => {
        selectedUserRef.current = selectedUser;
    }, [selectedUser]);

    // ✅ Setup socket connection and listener ONCE
    useEffect(() => {
        const newSocket = io(`${API_BASE_URL}`);
        setSocket(newSocket);

        newSocket.emit('join_room', currentUserId);



        newSocket.on('new_message', (message) => {
            // console.log('Received new message:', message);
            // console.log('Current selected user:', selectedUserRef.current);
            // console.log('Current user ID:', currentUserId);

            const selected = selectedUserRef.current;
            const currentId = Number(currentUserId);

            if (!selected || !message.senderId || !message.receiverId) {
                console.warn('Missing selected user or message IDs:', { selected, message });
                return;
            }

            const senderId = Number(message.senderId);
            const receiverId = Number(message.receiverId);
            const selectedId = Number(selected.id);

            const isBetweenCurrentAndSelected =
                (senderId === currentId && receiverId === selectedId) ||
                (senderId === selectedId && receiverId === currentId);

            if (isBetweenCurrentAndSelected) {
                console.log('✅ Adding message to conversation');
                setMessages(prev => [...prev, message]);
            } else {
                console.log('❌ Message not for current conversation', {
                    senderId,
                    receiverId,
                    currentId,
                    selectedId
                });
            }
        });


        return () => newSocket.disconnect();
    }, []);

    // Filter users based on search term
    useEffect(() => {
        if (!searchTerm.trim()) {
            setFilteredUsers(users);
        } else {
            const lowerSearch = searchTerm.toLowerCase();
            setFilteredUsers(
                users.filter(user =>
                    user.name.toLowerCase().includes(lowerSearch) ||
                    user.surname.toLowerCase().includes(lowerSearch)
                )
            );
        }
    }, [searchTerm, users]);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const token = localStorage.getItem('token');
                const usersData = await userApi.fetchUsers(token);
                setUsers(usersData.filter(user => user.id.toString() !== currentUserId));
                setUser(usersData.filter(user => user.id.toString() === currentUserId));
            } catch (error) {
                console.error('Error fetching users:', error);
            }
        };

        fetchUsers();
    }, []);// only runs on initial mount

    // Scroll to bottom when messages change
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    // Fetch chat history when a user is selected
    useEffect(() => {
        if (selectedUser) {
            const fetchMessages = async () => {
                try {
                    const token = localStorage.getItem('token');
                    const response = await fetch(`${API_BASE_URL}/messages?senderId=${currentUserId}&receiverId=${selectedUser.id}`, {
                        headers: {
                            'Authorization': `Bearer ${token}`
                        }
                    });
                    const data = await response.json();
                    setMessages(data);
                } catch (error) {
                    console.error('Error fetching messages:', error);
                }
            };
            fetchMessages();
        }
    }, [selectedUser]);


    const handleSendMessage = () => {
        if (newMessage.trim() && selectedUser && socket) {
            const messageData = {
                senderId: currentUserId,
                receiverId: selectedUser.id,
                message: newMessage.trim()
            };

            console.log('Sending message:', messageData);

            // Emit to server only – backend will handle broadcast
            socket.emit('private_message', messageData);

            // Clear input
            setNewMessage('');
        }
    };

    const isCurrentUserMessage = (msg) => {
        const senderId = msg.sender_id || msg.senderId;
        return senderId?.toString() === currentUserId;
    };

    return (
        <div>
            <SideMenu />
            <TopMenu user={user}/>
            <main className="chat-page">
                <div className="chat-container">
                    <div className="users-list">
                        {/* Search input */}
                        <input
                            type="text"
                            className="user-search-bar"
                            placeholder="Search users..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            style={{
                                width: '90%',
                                margin: '10px auto',
                                padding: '8px 12px',
                                borderRadius: '8px',
                                border: '1px solid #ccc',
                                display: 'block',
                            }}
                        />

                        {/* Filtered user list */}
                        {filteredUsers.map(user => (
                            <div
                                key={user.id}
                                className={`user-item ${selectedUser?.id === user.id ? 'active' : ''}`}
                                onClick={() => setSelectedUser(user)}
                                style={{display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', padding: '6px 10px', borderRadius: '6px'}}
                            >
                                <img
                                    src={`${API_BASE_URL}/uploads/${user.profile_pic}`}
                                    alt={`${user.name} ${user.surname}`}
                                    style={{ width: 32, height: 32, borderRadius: '50%', objectFit: 'cover' }}
                                />
                                <span>{user.name} {user.surname}</span>
                            </div>
                        ))}
                    </div>

                    <div className="chat-box">
                        {selectedUser ? (
                            <>
                                <div className="messages-container">
                                    {messages.map((msg, index) => (
                                        <div
                                            key={index}
                                            className={`message ${isCurrentUserMessage(msg) ? 'sent' : 'received'}`}
                                        >
                                            {msg.message}
                                        </div>
                                    ))}
                                    <div ref={messagesEndRef} />
                                </div>
                                <div className="message-input">
                                    <input
                                        type="text"
                                        value={newMessage}
                                        onChange={(e) => setNewMessage(e.target.value)}
                                        onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                                        placeholder="Type a message..."
                                    />
                                    <button onClick={handleSendMessage}>Send</button>
                                </div>
                            </>
                        ) : (
                            <div className="no-chat-selected">
                                Select a user to start chatting
                            </div>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
}

export default Chat;
