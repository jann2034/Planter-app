require('dotenv').config();
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const ACCESS_TOKEN_SECRET = process.env.ACCESS_TOKEN_SECRET;


const hashPassword = async (password) => {
    const saltRounds = 10; // How strong the hashing should be (10 is a good default)
    return await bcrypt.hash(password, saltRounds);
};

const comparePasswords = async (password, storedPassword) => {
    return await bcrypt.compare(password, storedPassword);
};

const generateToken = (user) => {
    return jwt.sign(
        { id: user.id, email: user.email },
        ACCESS_TOKEN_SECRET,
        { expiresIn: '2h' }
    );
};

const verifyToken = (token) => {
    return jwt.verify(token, ACCESS_TOKEN_SECRET);
};

const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Bearer <token>

    if (!token) return res.status(401).json({ message: 'Token missing' });

    try {
        req.user = verifyToken(token); // Store decoded user info in request
        next();
    } catch (err) {
        res.status(403).json({ message: 'Invalid token' });
    }
};

module.exports = {
    hashPassword,
    comparePasswords,
    generateToken,
    verifyToken,
    authenticateToken
};