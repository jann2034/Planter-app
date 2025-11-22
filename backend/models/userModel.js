//🔀ASYNC function -Declares that this function will return a Promise and will likely contain ⌛await

//db.query guide: db.query(sql, [params], callback)
//sql = sql query string
// [params] = array of values that replace ? placeholders (helps prevent SQL injection).
//callback = callback that handles the result or error.

const db = require('../services/database.js');

//----------------------------------------------------USER STUFF---------------------------------------------------//
const createUser = async (userData) => {
    try {
        const { name, surname, email, password, profile_pic, account_type, bio } = userData;
        const [result] = await db.query(
            'INSERT INTO users (name, surname, email, password, profile_pic, account_type, bio) VALUES (?, ?, ?, ?, ?, ?, ?)',
            [name, surname, email, password, profile_pic, account_type, bio]
        );
        return { id: result.insertId, name, email }; // Return new user data
    } catch (err) {
        console.error('Database error in createUser:', err);
        throw err;
    }
}

const getUsers = async () => {
    try {
        const [users] = await db.query("SELECT * FROM users");
        return users;
    } catch (err) {
        console.error('Database error in getUsers:', err);
        throw err;
    }
};

const getUserById = async (id) => {
    try{
        const [results] = await db.query('SELECT * FROM users WHERE id = ?', [id]);
        return results[0]; // Return first user if found
    }catch(err) {
        console.error('Database error in getUserById:', err);
        throw err;
    }
}

// Get a user from the database by their email
const getUserByEmail = async (email) => {
    try {
        const [results] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
        return results[0]; // Return first user if found
    } catch (err) {
        console.error('Database error in getUserByEmail:', err);
        throw err;
    }
};

const updateUser = async (id, updatedData) => {
    try {
        let { name, surname, email, password, profile_pic, account_type, bio } = updatedData;

        if (!password) {
            const [rows] = await db.query('SELECT password FROM users WHERE id = ?', [id]);
            if (rows.length === 0) {
                throw new Error('User not found');
            }
            password = rows[0].password;
        }

        if (!profile_pic) {
            const [rows] = await db.query('SELECT profile_pic FROM users WHERE id = ?', [id]);
            if (rows.length === 0) throw new Error('User not found');
            profile_pic = rows[0].profile_pic;
        }

        const [result] = await db.query(
            'UPDATE users SET name = ?, surname = ?, email = ?, password = ?, profile_pic = ?, account_type = ? , bio = ? WHERE id = ?',
            [name, surname, email, password, profile_pic, account_type, bio, id]
        );
        return result.affectedRows > 0; // How do i make it return the updated data? ❓
    } catch (err) {
        console.error('Database error in updateUser:', err);
        throw err;
    }
}

const deleteUser = async (id) => {
    try {
        const [result] = await db.query('DELETE FROM users WHERE id = ?', [id]);
        return result.affectedRows > 0; // Should i do affectedRows === 1 instead? ❓
    } catch (err) {
        console.error('Database error in deleteUser:', err);
        throw err;
    }
}

//-----------------------------------------------------PLANT STUFF---------------------------------------------------//

const getUserPlants = async (id) => {
    try {
        const [results] = await db.query('SELECT * FROM plants WHERE user_id = ?', [id]);
        return results; // Return all plants for the user
    } catch (err) {
        console.error('Database error in getUserPlants:', err);
        throw err;
    }
}

//-----------------------------------------------------ADDRESS STUFF---------------------------------------------------//




//-----------------------------------------------------PAYMENT STUFF---------------------------------------------------//




module.exports = {
    getUsers,
    getUserByEmail,
    getUserById,
    getUserPlants,
    createUser,
    updateUser,
    deleteUser,
};