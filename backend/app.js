const express = require('express');
const app = express();
const path = require('path');
const port = process.env.PORT || 3000;

const cors = require('cors');
const http = require('http'); // Required for socket.io
const { setupSocket } = require('./services/socket'); // Import socket setup

const server = http.createServer(app); // Create HTTP server for socket.io

app.use(cors(
    {
        allowedHeaders: ['Content-Type', 'Authorization'],
}
));

app.use(express.json()); // Parse JSON bodies
app.use('/uploads', express.static(path.join(__dirname, 'public/uploads')));

const indexRouter = require('./routes/index');
const usersRouter = require('./routes/users');
const plantRouter = require('./routes/plants');
const requestRouter = require('./routes/requests');
const messageRouter = require('./routes/messages');

const { addMessage } = require('./models/messageModel');

app.use('/api', indexRouter);
app.use('/users', usersRouter);
app.use('/plants', plantRouter);
app.use('/requests', requestRouter);
app.use('/messages', messageRouter);

// Setup socket.io
setupSocket(server);

app.use(express.static(path.join(__dirname,'../frontend/dist')));
app.use((req,res) => {
    res.sendFile(path.join(__dirname, "../frontend/dist", 'index.html'));
})

server.listen(port, () => {
    console.log(`Server listening at http://localhost:${port}`);
});