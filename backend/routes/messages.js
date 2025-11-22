const express = require('express');
const router = express.Router();
const { fetchMessages } = require('../controllers/messageController');
const authentication = require('../services/authentication');

router.use(authentication.authenticateToken);
// Route to fetch messages between two users
router.get('/', fetchMessages);

module.exports = router;