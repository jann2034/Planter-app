const db = require("../services/database");
const getAddresses = async()=> {
    try {
        const [addresses] = await db.query("SELECT * FROM addresses");
        return addresses;
    } catch (err) {
        console.error('Database error in getAddresses:', err);
        throw err;
    }
}

const getUserAddress = async (id) => {
    try {
        const [results] = await db.query('SELECT * FROM addresses WHERE user_id = ?', [id]);
        return results[0]; // Return first address if found
    } catch (err) {
        console.error('Database error in getUserAddress:', err);
        throw err;
    }
}

const addAddress = async (id, newAddress) => {
    try {
        let { country, country_code, city_town, post_code, street, house_nr, door, other } = newAddress;
        const [result] = await db.query('INSERT INTO addresses (user_id, country, country_code, city_town, post_code, street, house_nr, door, other) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
            [id, country, country_code, city_town, post_code, street, house_nr, door, other]);
        return result.insertId; // Return the ID of the newly created address
    } catch (err) {
        console.error('Database error in addAddress:', err);
        throw err;
    }
}

const updateAddress = async (id, updatedAdrr) => {
    try {
        let { country, country_code, city_town, post_code, street, house_nr, door, other  } = updatedAdrr;
        const [result] = await db.query('UPDATE addresses SET country = ?, country_code = ?, city_town = ?, post_code = ?, street = ?, house_nr = ?, door = ?, other = ?  WHERE user_id = ?', [country, country_code, city_town, post_code, street, house_nr, door, other, id]);
        return result.affectedRows > 0; // Return true if update was successful
    } catch (err) {
        console.error('Database error in updateAddress:', err);
        throw err;
    }
}

module.exports = {
    getAddresses,
    getUserAddress,
    addAddress,
    updateAddress
};