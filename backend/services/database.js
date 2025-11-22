require('dotenv').config();
const mysql = require('mysql2/promise'); // Use promise-based API

const config = mysql.createPool({ // Use a connection pool for better performance
    host: "atp.fhstp.ac.at",
    port: 8007,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: "cc241051"
});

console.log('Database pool created');

module.exports = config;